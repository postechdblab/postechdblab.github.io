// Citation exports use the lab's metadata, including the original order of names.
(() => {
  'use strict';

  const months = 'January February March April May June July August September October November December'.split(' ');
  const dateTail = /,?\s*(?:[a-z]{3,9}\.?,?\s+)?(?:19|20)\d{2}(?:년\s*\d{1,2}월)?\.?$/i;
  const talkType = { keynotes: 'Keynote', 'invited-talks': 'Invited talk' };

  function doiOf(links = []) {
    // Unrelated URL parameters (e.g. CiteSeerX's internal "doi") are not DOIs.
    for (const { url } of links) {
      const match = url?.replace(/%2f/ig, '/').match(
        /^https?:\/\/(?:(?:dl|dlnext)\.acm\.org\/doi\/(?:abs\/|pdf\/|full\/)?|link\.springer\.com\/(?:article|chapter)\/|(?:dx\.)?doi\.org\/)(10\.\d{4,9}\/[\w.()/:;-]+)(?:[?#]|$)/i
      );
      if (match) return match[1];
    }
  }

  function tex(value) {
    const replacements = { '\\': '\\textbackslash{}', '^': '\\textasciicircum{}', '~': '\\textasciitilde{}' };
    return String(value).replace(/[\\{}%$#&_~^]/g, c => replacements[c] || '\\' + c);
  }

  function authorField(authors) {
    if (!authors) return '';
    // Keep Korean names together so styles cannot reverse family and given names.
    if (/[가-힣]/.test(authors)) {
      return authors.split(/[,\.]\s*/).filter(Boolean).map(name => '{' + tex(name.trim()) + '}').join(' and ');
    }
    // The archive uses both "Han, W." and full given-name-first lists.
    const names = /^[^,]+,\s*[A-Z]\./i.test(authors)
      ? authors.replace(/(\p{L}{2,})\.\s+([A-Z]\.)(?=,|$)/gu, '$1, $2')
          .replace(/([A-Z]\.)\s+(\p{Lu}[\p{L}-]+,)/gu, '$1, $2')
          .replace(/\.\s*,\s*(?:and\s+)?/gi, '. and ').split(/\s+and\s+/i)
      : authors.split(/,\s*(?:and\s+)?|\s+and\s+/i);
    return names.filter(Boolean).map(name => tex(name.trim())).join(' and ');
  }

  function clean(details = '') {
    return details.replace(/\s*\((?:(?:Co-)?Corresponding Author|ISSN:[^)]+)\)/gi, '')
      .replace(/\s*\(invited to VLDB Journal.*$/i, '')
      .replace(/\s+/g, ' ').replace(/ +,/g, ',').replace(/\.,\s+(?=\d{4}\b)/g, '. ')
      .replace(/(pp|No)\.\s*(?=\d)/g, '$1. ').replace(/\bFiland\b/, 'Finland').trim();
  }

  function text(record) {
    const { authors, title, section, year, venue } = record;
    const doi = doiOf(record.links);
    const finish = s => /[.?!]$/.test(s) ? s : s + '.';
    const detail = clean(record.details)
      .replace(/^In .+? \(PVLDB\)/, 'Proceedings of the VLDB Endowment (PVLDB)')
      .replace(/^In Proc\.,?\s+(?:the\s+)?/i, 'In Proceedings of the ')
      .replace(/Int[’']l/g, 'International').replace(/\bconf\./gi, 'Conference')
      .replace(/pp\. (\d+)-(\d+)/g, 'pp. $1–$2') || [venue, year].filter(Boolean).join(', ');
    const kind = talkType[section];
    return [
      authors && finish(authors),
      finish(title),
      detail && finish(kind ? kind + ', ' + detail : detail),
      doi && 'https://doi.org/' + doi
    ].filter(Boolean).join(' ');
  }

  function proceedings(fields, details, record) {
    // Separate conference, abbreviation and location so the city is not part of the title.
    const [name, ...rest] = details.replace(dateTail, '')
      .replace(/^In (?:Proc\.,?\s+)?(?:the\s+)?/i, '')
      .replace(/,\s*(?:pp\.|Vol\.?|No\.)\s*[\d –-]+\.?/gi, '')
      .replace(/Int[’']l/g, 'International').replace(/\bconf\./gi, 'Conference')
      .split(/,\s*/);
    let book = name || record.venue;
    if (/^(?:(?:IEEE|ACM) )?(?:SIGMOD|PODS|ICDE|ICLR|ICML|BigData|NeurIPS|CVPR|EMNLP|ACL)(?: \d{4})?$/i.test(rest[0])) {
      book += ' (' + rest.shift() + ')';
    }
    if (/^in conjunction with /i.test(rest[0])) book += ', ' + rest.shift();
    if (book) fields.booktitle = tex((/^In Proc\./i.test(details) ? 'Proceedings of the ' : '') + book);
    if (rest.length) fields.address = tex(rest.join(', '));
  }

  function bibtex(record) {
    const { section, id, authors, title, year, venue, details = '', month } = record;
    const type = section.endsWith('journals') || section === 'others' ? 'article'
      : section.endsWith('conference-proceedings') ? 'inproceedings' : 'misc';
    const first = authors?.split(/,|\sand\s/)[0].trim().split(/\s+/).pop();
    const prefix = first?.normalize('NFD').replace(/[^a-z]/ig, '').toLowerCase() || 'dslab';
    const key = prefix + year + '-' + String(id).replace(/[^a-z0-9_-]/ig, '');
    const fields = {};
    if (authors) fields.author = authorField(authors);
    fields.title = '{' + tex(title) + '}';
    const cleaned = clean(details);

    if (type === 'article') {
      const journal = /\bPVLDB\b/i.test(details) ? 'Proceedings of the VLDB Endowment'
        : cleaned.split(',')[0].replace(/Int[’']l/g, 'International') || venue;
      if (journal) fields.journal = tex(journal);
    } else if (type === 'inproceedings') {
      proceedings(fields, cleaned.replace(/\s*\((?:Demo|oral presentation|selected as [^)]+)\)/gi, ''), record);
    } else {
      const source = cleaned.replace(dateTail, '').replace(/,\s*(?:출원일|등록일)$/, '') || venue;
      fields.howpublished = tex([talkType[section], source].filter(Boolean).join(', '));
    }
    fields.year = tex(year);
    if (months[month - 1]) fields.month = months[month - 1];
    if (type !== 'misc') {
      const supplement = details.match(/\b(\d+)\((Suppl \d+)\):(\w+)/);
      const volume = details.match(/\bVol\.?\s*(\d+(?:[-–]\d+)?)(?=,)|제\s*(\d+)권/i);
      const number = details.match(/\b(?:No\.?|Issue)\s*(\d+)|제\s*(\d+)호/i);
      const pages = details.match(/\bpp\.\s*(\d+(?:[-–]\d+)?)/i)?.[1] || supplement?.[3];
      fields.volume = volume?.[1]?.replace(/[-–]/, '--') || volume?.[2] || supplement?.[1];
      fields.number = number?.[1] || number?.[2] || supplement?.[2];
      fields.pages = pages?.replace(/[-–]/, '--');
      fields.issn = details.match(/\bISSN:\s*([\dX-]+)/i)?.[1];
      const note = details.match(/\((Demo|oral presentation|selected as [^)]+)\)/i)?.[1];
      if (note) fields.note = tex(note);
    }
    // DOI is a machine-readable identifier. Its underscore must remain literal.
    fields.doi = doiOf(record.links);
    const lines = Object.entries(fields).filter(([, value]) => value)
      .map(([name, value]) => '  ' + name + ' = {' + value + '}');
    return '@' + type + '{' + key + ',\n' + lines.join(',\n') + '\n}';
  }

  window.Citations = Object.freeze({ bibtex, text });
})();
