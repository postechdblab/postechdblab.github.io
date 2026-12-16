"""Build records.json from the public POSTECH DSLab publications HTML.

Run with Python 3.9+; no packages or network required.
    python3 extract.py [source.html] [records.json]

Keep the lab's bibliographic categories and link targets. Parse the actual
dates in the entries, since the early years have no separate year headings.
"""
import argparse
from collections import Counter
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import urlsplit


SECTIONS = {
    "international-journals", "international-conference-proceedings", "others",
    "domestic-journals", "domestic-conference-proceedings",
    "international-patents", "domestic-patents", "keynotes", "invited-talks",
}
TALKS = {"keynotes", "invited-talks"}
MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
YEAR = r"(?<![\d-])(?:19[89]\d|20\d\d)(?![\d-])"
CONFERENCES = (
    r"\b(SIGMOD|NeurIPS|EMNLP|ICML|ICDE|ICLR|BigData|ACL|PODS|CVPR|Middleware|"
    r"AAAI|KDD|SIGKDD|BHI|DASFAA|DTMBIO|BIOKDD|CIKM|VLDB|WWW|ICIC|ISI|IKE|COMPSAC)\b"
)

# Keep the unabridged names and page/volume details in each record's details.
VENUES = {
    "The VLDB Journal": "VLDB J.",
    "Information Sciences": "Inf. Sci.",
    "Distributed and Parallel Databases": "DAPD",
    "IEEE Transactions on Knowledge and Data Engineering": "TKDE",
    "Int’l Journal of Data Mining and Bioinformatics": "IJDMB",
    "BMC Medical Informatics and Decision Making": "BMC MIDM",
    "Multimedia Tools and Applications": "MTAP",
    "World Wide Web Journal": "WWW J.",
    "Int’l Journal of Computer Systems Science & Engineering": "CSSE",
    "Int’l Journal of Computer Systems Science and Engineering": "CSSE",
    "Journal of Systems and Software": "JSS",
    "Journal of Object Technology": "JOT",
    "Information and Software Technology": "IST",
    "Information & Software Technology": "IST",
    "Telecommunication Review": "Telecom. Rev.",
    "한국정보과학회지": "정보과학회지",
    "한국멀티미디어학회 논문지": "KMMS",
    "한국컴퓨터종합학술대회": "KCC",
    "한국데이터베이스학술대회": "KDBC",
    "한국소프트웨어종합학술대회 추계학술발표대회": "KSC",
    "Data Intelligence Workshop": "Data Intelligence",
    "Distinguished Seminar": "KT",
    "Ulsan National Institute of Science and Technology": "UNIST",
    "Korea Advanced Institute of Science and Technology": "KAIST",
    "the Hong Kong University of Science and Technology": "HKUST",
    "the University of Hong Kong": "HKU",
    "the Chinese University of Hong Kong": "CUHK",
    "University of Illinois at Chicago": "UIC",
    "IBM Almaden Research Center": "IBM Almaden",
    "IBM Almaden Research Lab.": "IBM Almaden",
}


def venue(section, details):
    name = details.partition(",")[0].strip()
    if section == "international-patents":
        if "PCT/" in details:
            return "PCT"
        if "U.S. Patent" in details:
            return "US Patent"
        if "U.S. App" in details:
            return "US App."
    if section == "domestic-patents":
        if "등록번호" in details:
            return "KR Patent"
        if "출원번호" in details:
            return "KR App."
    if section in TALKS:
        for abbr in ("DASFAA", "SIGMOD", "iDB", "SWCS"):
            if abbr in name:
                return abbr
        return VENUES.get(name, name.replace(" University", " Univ."))
    if "(PVLDB)" in name:
        return "VLDB"
    if section == "international-conference-proceedings":
        if "Workshop on Data and Text Mining" in details:
            return "DTMBIO"
        if "Conf. on Data Engineering" in details:
            return "ICDE"
        if "Workshop on Intelligent Storage Technology" in details:
            return "Intell. Storage"
        # Capture the workshop rather than its co-located conference.
        match = re.search(CONFERENCES, details)
        if match:
            return {"SIGKDD": "KDD"}.get(match[0], match[0])
        raise ValueError(f"Unknown conference, update CONFERENCES for {details!r}.")
    if section == "domestic-journals":
        if name.startswith("한국정보과학회") and "논문지" in name:
            return "KIISE DB" if "베이스" in name else "KIISE 컴퓨팅"
        if "한국정보처리학회" in name:
            return "KIPS DB"
    if section == "domestic-conference-proceedings":
        for keyword, abbr in (("한국정보처리학회", "KIPS"), ("한국정보과학회", "KIISE"),
                              ("대한의료 정보학회", "KOSMI"), ("한국콘텐츠학회", "한국콘텐츠학회")):
            if keyword in name:
                return abbr
    return VENUES.get(name, name)


def date(details):
    years = set(re.findall(YEAR, details))
    if len(years) != 1:
        raise ValueError(f"Missing or ambiguous date in {details!r}")
    year = years.pop()
    kr = re.search(rf"{year}년\s*(\d{{1,2}})월", details)
    if kr:
        return int(year), int(kr[1])
    for month, prefix in enumerate(MONTHS, 1):
        if re.search(rf"\b{prefix}[a-z]*\.?,?\s+{year}\b", details):
            return int(year), month
    return int(year), 0


def resource(label, url):
    parsed = urlsplit(url)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise ValueError(f"Invalid external resource: {url}")
    if parsed.hostname in ("youtu.be", "www.youtube.com", "youtube.com"):
        label = "Video"
    elif parsed.hostname == "iclr.cc" and "/PosterPDFs/" in parsed.path:
        label = "Poster"
    elif label == "GIT":
        label = "Code"
    return {"label": label, "url": url}


def make_record(section, title, authors, details, links):
    if not title or not details or (not authors and section not in TALKS):
        raise ValueError(f"Incomplete {section} record: {title!r}, {details!r}")
    year, month = date(details)
    # IDs are independent of list order, attachments and author punctuation.
    # Repeated talks and distinct patent filings can share a title and year.
    disambiguate = details if section in TALKS or section.endswith("patents") else ""
    identity = f"{section}|{year}|{title}|{disambiguate}".casefold()
    identifier = "p" + sha256(identity.encode()).hexdigest()[:9]
    authors = (authors.replace("Whang, K. Han, W.", "Whang, K., Han, W.")
               .replace("Kim. M.", "Kim, M.").replace("V.,Raman", "V., Raman")
               .replace("박 용희. 김 현지", "박 용희, 김 현지").replace(", j.", ", J."))
    return dict(id=identifier, year=year, month=month, section=section, title=title,
                authors=authors, venue=venue(section, details), details=details, links=links)


class ArchiveParser(HTMLParser):
    """Read only the publication paragraphs inside #gridid on the lab site."""

    def __init__(self):
        super().__init__()
        self.depth = 0
        self.section = None
        self.sections = set()
        self.row = None
        self.records = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "div" and (self.depth or attrs.get("id") == "gridid"):
            self.depth += 1
        if not self.depth:
            return
        if tag == "h2":
            self.section = attrs.get("id")
            self.sections.add(self.section)
        if tag == "p" and self.section in SECTIONS:
            self.row = {"title": "", "authors": "", "details": ""}
            self.field = "details"
            self.links = []
        if self.row is not None:
            if tag == "strong":
                # A second strong element may mark oral/highlight notes.
                self.field = "details" if self.row["title"] else "title"
            elif tag == "em":
                self.field = "authors"
            elif tag == "a":
                self.field = "label"
                self.row["label"] = ""
                self.href = attrs["href"].strip()
            elif tag == "br":
                self.handle_data(" ")

    def handle_data(self, data):
        if self.row is not None:
            self.row[self.field] += data

    def handle_endtag(self, tag):
        if tag == "div" and self.depth:
            self.depth -= 1
        if self.row is None:
            return
        if tag == "a":
            label = self.row.pop("label").strip(" []\n\t")
            self.links.append(resource(label, self.href))
        if tag in {"strong", "em", "a"}:
            self.field = "details"
        if tag == "p":
            fields = {key: " ".join(value.split()) for key, value in self.row.items()}
            self.row = None
            if not any(fields.values()) or re.fullmatch(YEAR, fields["title"]):
                return
            self.records.append(make_record(self.section, **fields, links=self.links))


def extract(html):
    parser = ArchiveParser()
    parser.feed(html)
    parser.close()
    extra = parser.sections - SECTIONS - {"group-highlights", "notice-for-undergrads"}
    if extra:
        raise ValueError(f"Review new publication sections: {extra}")
    missing = SECTIONS - {r["section"] for r in parser.records}
    if missing:
        raise ValueError(f"Missing expected sections: {missing}")
    counts = Counter(r["id"] for r in parser.records)
    duplicates = [key for key in counts if counts[key] > 1]
    if duplicates:
        raise ValueError(f"Duplicate record IDs: {duplicates}")
    return sorted(parser.records, key=lambda r: (-r["year"], -r["month"]))


if __name__ == "__main__":
    here = Path(__file__).resolve().parent
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("source", nargs="?", type=Path, default=here / "source.html")
    args.add_argument("output", nargs="?", type=Path, default=here / "records.json")
    options = args.parse_args()
    data = extract(options.source.read_text(encoding="utf-8"))
    options.output.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(data)} records ({data[-1]['year']}–{data[0]['year']})")
    print(dict(Counter(r["section"] for r in data)))
    print(dict(Counter(a["label"] for r in data for a in r["links"])))
