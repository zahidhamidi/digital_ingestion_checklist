import { useEffect, useMemo, useState } from 'react';

const checklistSections = [
  {
    title: 'Well',
    items: [
      {
        id: 'wellGuid',
        label: 'WellGUID',
        description: 'Is WellGUID available? If not available, well name will be assigned as WellGUID.'
      },
      {
        id: 'wellName',
        label: 'Well Name',
        description: 'Each lateral is considered as a "Well". Pilot Hole should be identified as a separate Well.'
      },
      {
        id: 'wellboreName',
        label: 'Wellbore Name can be excluded',
        description: ''
      },
      {
        id: 'uwi',
        label: 'UWI',
        description: 'Is UWI available? If not available, well name will be assigned as UWI.'
      },
      {
        id: 'fieldName',
        label: 'Field Name',
        description: ''
      },
      {
        id: 'offshore',
        label: 'Offshore or Onshore indicator',
        description: ''
      },
      {
        id: 'latitudeLongitude',
        label: 'Latitude and Longitude',
        description: 'In Decimal Degree.'
      }
    ]
  },
  {
    title: 'Survey',
    items: [
      {
        id: 'surveyMd',
        label: 'MD',
        description: ''
      },
      {
        id: 'inclination',
        label: 'Inclination',
        description: ''
      },
      {
        id: 'azimuth',
        label: 'Azimuth',
        description: ''
      }
    ]
  },
  {
    title: 'Section',
    items: [
      {
        id: 'sectionDiameter',
        label: 'Diameter',
        description: ''
      },
      {
        id: 'sectionTopDepthMd',
        label: 'TopDepthMD',
        description: ''
      },
      {
        id: 'sectionBottomDepthMd',
        label: 'BottomDepthMD',
        description: ''
      }
    ]
  },
  {
    title: 'Casing',
    items: [
      {
        id: 'casingType',
        label: 'Casing Type',
        description: 'DIF does not support tapered casing input. Please specify the top and bottom depth for both casing sizes of the string. Otherwise, please choose one of the casing sizes to be input.'
      },
      {
        id: 'casingTopDepthMd',
        label: 'TopDepthMD',
        description: ''
      },
      {
        id: 'casingBottomDepthMd',
        label: 'BottomDepthMD',
        description: ''
      },
      {
        id: 'outsideDiameter',
        label: 'Outside Diameter',
        description: ''
      }
    ]
  },
  {
    title: 'Rig',
    items: [
      {
        id: 'rigName',
        label: 'Rig Name',
        description: ''
      },
      {
        id: 'rigType',
        label: 'Rig Type',
        description: ''
      }
    ]
  },
  {
    title: 'Activity',
    items: [
      {
        id: 'activityCode',
        label: 'Activity Code',
        description: 'At least two (2) levels of Activity codes available? Is Activity codes available (2 levels recommended).'
      },
      {
        id: 'activityDefinition',
        label: 'Activity code definition is available?',
        description: 'Is the definition of each activity code provided?'
      },
      {
        id: 'activityGeneric',
        label: 'Activity codes are generic?',
        description: 'Examples: TRIPPING, RU/RD, BHAH. If YES, code reassignment will be required upon confirmation with customer. Reassignment may consume effort and time.'
      },
      {
        id: 'activityNonSignificant',
        label: 'Activity codes include non-significant activities?',
        description: 'Examples: Abandonment, Completions, Post-drilling well intervention, Production.'
      },
      {
        id: 'nptCode',
        label: 'NPT Code',
        description: 'Time classification of Productive/Non-Productive is available? Is time classification for Productive/Non-Productive activities available?'
      },
      {
        id: 'nptAbbreviation',
        label: 'Time classification abbreviation definition required?',
        description: 'Please provide the Time classification abbreviation definition.'
      },
      {
        id: 'nptReasonProvided',
        label: 'Is NPT Reason and/or NPT Details provided?',
        description: 'Are NPT Reason and NPT Details included in the data?'
      },
      {
        id: 'nptReasonDefinition',
        label: 'NPT Reason and/or NPT Details abbreviation definition required?',
        description: 'Is the definition of each NPT Reason code and/or NPT Details available?'
      },
      {
        id: 'startEndDepths',
        label: 'Start and End Depths (Drilling progression)',
        description: 'Are the start and end depths provided?'
      },
      {
        id: 'startEndDate',
        label: 'Start and End Date',
        description: 'Is the start and/or end date/time or duration available?'
      },
      {
        id: 'timestampConsistency',
        label: 'Timestamp consistent and not overlapping?',
        description: 'Ensure the timestamps do not overlap. Examples: 06/01/2022 12:00 -> 13:00 and 06/01/2022 12:00 -> 15:00.'
      },
      {
        id: 'wellboreDiameter',
        label: 'Wellbore Diameter',
        description: ''
      },
      {
        id: 'dualRigOperation',
        label: 'Dual Rig Operation',
        description: 'Is the report inclusive of dual rig operations? If YES, are the rigs clearly identified in operation comments or in other data columns?'
      }
    ]
  },
  {
    title: 'Drilling Parameters',
    items: [
      {
        id: 'drillingParametersSource',
        label: 'Drilling parameters data source',
        description: 'Drilling parameters from DDR? Ensure drilling parameters include MD, WOB, RPM and ROP. If ROP is not present, it will be calculated based on timestamp and depth data.'
      },
      {
        id: 'lasDlisFormat',
        label: 'LAS or DLIS format?',
        description: 'XML files require a custom processing workflow and additional effort.'
      }
    ]
  },
  {
    title: 'Run Summary',
    items: [
      {
        id: 'runSummary',
        label: 'Is run summary available?',
        description: ''
      }
    ]
  }
];

const allChecklistItems = checklistSections.flatMap((section) => section.items);

const countryToGeounit = {
  'Albania': 'EUR',
  'Algeria': 'NAF',
  'Angola': 'ACE',
  'Armenia': 'EUR',
  'Aruba': 'GTC',
  'Australia': 'APG',
  'Austria': 'EUR',
  'Azerbaijan': 'AZT',
  'Bahamas': 'MCA',
  'Bahrain': 'KSA',
  'Bangladesh': 'INM',
  'Barbados': 'GTC',
  'Belarus': 'RUL',
  'Belgium': 'EUR',
  'Belize': 'MCA',
  'Benin': 'NAW',
  'Bermuda': 'GTC',
  'Bolivia': 'ABC',
  'Bosnia and Herzegovina': 'EUR',
  'Botswana': 'ACE',
  'Brazil': 'BRZ',
  'Brunei Darussalam': 'EAG',
  'Bulgaria': 'EUR',
  'Burkina Faso': 'NAW',
  'Burundi': 'ACE',
  'Cambodia': 'EAG',
  'Cameroon': 'NAW',
  'Cayman Islands': 'MCA',
  'Chad': 'NAF',
  'Chile': 'ABC',
  'China': 'CHG',
  'Colombia': 'ECP',
  'Congo': 'ACE',
  'Costa Rica': 'MCA',
  "Cote d'Ivoire": 'NAW',
  'Croatia': 'EUR',
  'Cuba': 'MCA',
  'Curacao': 'GTC',
  'Cyprus': 'EUR',
  'Czech Republic': 'EUR',
  'Denmark': 'SCA',
  'Djibouti': 'ACE',
  'Dominican Republic': 'MCA',
  'Ecuador': 'ECP',
  'Egypt': 'ESG',
  'El Salvador': 'MCA',
  'Equatorial Guinea': 'NAW',
  'Estonia': 'EUR',
  'Falkland Islands': 'EUR',
  'Faroe Islands': 'EUR',
  'Finland': 'EUR',
  'France': 'EUR',
  'French Guyana': 'GTC',
  'Gabon': 'ACE',
  'Gambia': 'NAW',
  'Georgia': 'AZT',
  'Germany': 'EUR',
  'Ghana': 'NAW',
  'Greece': 'EUR',
  'Greenland': 'SCA',
  'Grenada': 'GTC',
  'Guatemala': 'MCA',
  'Guinea': 'NAW',
  'Guinea-Bissau': 'NAW',
  'Guyana': 'GTC',
  'Haiti': 'MCA',
  'Honduras': 'MCA',
  'Hong Kong': 'CHG',
  'Hungary': 'EUR',
  'Iceland': 'EUR',
  'India': 'INM',
  'Indonesia': 'ING',
  'Iran': 'QTG',
  'Iraq': 'IRQ',
  'Ireland': 'EUR',
  'Israel': 'EUR',
  'Italy': 'EUR',
  'Jamaica': 'MCA',
  'Japan': 'CHG',
  'Jordan': 'ESG',
  'Kazakhstan': 'KZU',
  'Kenya': 'ACE',
  'Kiribati': 'APG',
  'Kuwait': 'KWT',
  'Kyrgyzstan': 'KZU',
  "Lao People's Democratic Republic": 'EAG',
  'Latvia': 'EUR',
  'Lebanon': 'ESG',
  'Liberia': 'NAW',
  'Lithuania': 'EUR',
  'Libya': 'NAF',
  'Luxembourg': 'EUR',
  'Madagascar': 'ACE',
  'Malawi': 'ACE',
  'Malaysia': 'EAG',
  'Mali': 'NAF',
  'Malta': 'NAF',
  'Mauritania': 'NAW',
  'Mauritius': 'ACE',
  'Mexico': 'MCA',
  'Moldova': 'EUR',
  'Monaco': 'EUR',
  'Mongolia': 'CHG',
  'Montenegro': 'EUR',
  'Morocco': 'NAF',
  'Mozambique': 'ACE',
  'Myanmar': 'EAG',
  'Namibia': 'ACE',
  'Netherlands': 'EUR',
  'New Zealand': 'APG',
  'Nicaragua': 'MCA',
  'Niger': 'NAF',
  'Nigeria': 'NAW',
  'North Korea': 'CHG',
  'Norfolk Island': 'APG',
  'Norway': 'SCA',
  'Oman': 'OPG',
  'Pakistan': 'OPG',
  'Palau': 'EAG',
  'Panama': 'MCA',
  'Papua New Guinea': 'APG',
  'Paraguay': 'ABC',
  'Peru': 'ECP',
  'Philippines': 'EAG',
  'Poland': 'EUR',
  'Portugal': 'EUR',
  'Puerto Rico': 'MCA',
  'Qatar': 'QTG',
  'Romania': 'EUR',
  'Russia': 'RUL',
  'Rwanda': 'ACE',
  'Saint Kitts and Nevis': 'GTC',
  'Sao Tome and Principe': 'NAW',
  'Saudi Arabia': 'KSA',
  'Senegal': 'NAW',
  'Serbia': 'EUR',
  'Seychelles': 'ACE',
  'Sierra Leone': 'NAW',
  'Singapore': 'EAG',
  'Slovakia': 'EUR',
  'Slovenia': 'EUR',
  'Somalia': 'ACE',
  'South Africa': 'ACE',
  'South Korea': 'CHG',
  'South Sudan': 'ACE',
  'Spain': 'EUR',
  'Sri Lanka': 'INM',
  'Sudan': 'ESG',
  'Suriname': 'GTC',
  'Sweden': 'SCA',
  'Switzerland': 'EUR',
  'Taiwan': 'CHG',
  'Tajikistan': 'KZU',
  'Tanzania': 'ACE',
  'Thailand': 'EAG',
  'Timor-Leste': 'APG',
  'Togo': 'NAW',
  'Trinidad and Tobago': 'GTC',
  'Tunisia': 'NAF',
  'Turkey': 'EUR',
  'Turkmenistan': 'AZT',
  'Uganda': 'ACE',
  'Ukraine': 'EUR',
  'United Arab Emirates': 'EMG',
  'United Kingdom': 'EUR',
  'Uruguay': 'BRZ',
  'Uzbekistan': 'KZU',
  'Vanuatu': 'APG',
  'Venezuela': 'MCA',
  'Vietnam': 'EAG',
  'Virgin Islands, British': 'MCA',
  'Yemen': 'OPG',
  'Zambia': 'ACE',
  'Zimbabwe': 'ACE',
  'Democratic Republic of the Congo': 'ACE',
  'Congo, The Democratic Republic of the': 'ACE'
};

const countryAliases = {
  'Congo, The Democratic Republic Of The': 'Democratic Republic of the Congo',
  'Democratic Republic of the Congo': 'Democratic Republic of the Congo',
  "Cote D'ivoire": "Cote d'Ivoire",
  'Cote D’ivoire': "Cote d'Ivoire",
  'Ivory Coast': "Cote d'Ivoire",
  'Republic of South Sudan': 'South Sudan',
  'South Sudan, Republic Of': 'South Sudan',
  'Russia Land': 'Russia',
  'Russian Federation': 'Russia',
  'Viet Nam': 'Vietnam',
  'Taiwan, Province of China': 'Taiwan',
  'Curaçao': 'Curacao',
  Curacao: 'Curacao',
  'Falkland Islands (Malvinas)': 'Falkland Islands',
  Bosnia: 'Bosnia and Herzegovina',
  'Moldova, Republic Of': 'Moldova',
  Moldova: 'Moldova',
  'Congo, The Democratic Republic of the': 'Democratic Republic of the Congo'
};

const countryOptions = Object.keys(countryToGeounit).sort();

const normalizeCountryName = (value = '') => {
  const trimmed = value.trim();
  if (!trimmed) return '';
  const direct = countryToGeounit[trimmed];
  if (direct) return trimmed;
  const aliasMatch = countryAliases[trimmed];
  if (aliasMatch) return aliasMatch;
  const normalized = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const match = Object.keys(countryToGeounit).find((name) => {
    const candidate = name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    return candidate === normalized;
  });
  return match || trimmed;
};

const initialForm = {
  assessmentName: '',
  projectName: '',
  pic: '',
  country: '',
  geounit: '',
  numberOfWells: '',
  dataResidency: 'yes',
  items: allChecklistItems.reduce((acc, item) => {
    acc[item.id] = { value: 'yes', remark: '' };
    return acc;
  }, {})
};

const calculateCompleteness = (items = {}) => {
  const relevantSections = checklistSections.filter((section) => {
    if (section.title === 'Drilling Parameters' || section.title === 'Run Summary') {
      return section.items.some((item) => items[item.id]?.value !== 'na');
    }
    return true;
  });

  const relevantItems = relevantSections.flatMap((section) => section.items);
  const total = relevantItems.length;
  const answered = relevantItems.filter((item) => {
    const value = items[item.id]?.value;
    return value === 'yes' || value === 'no';
  }).length;

  if (total === 0) return 0;
  return Math.round((answered / total) * 100);
};

function App() {
  const [search, setSearch] = useState('');
  const [entries, setEntries] = useState([]);
  const [selectedEntryId, setSelectedEntryId] = useState('');
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showCountrySuggestions, setShowCountrySuggestions] = useState(false);
  const [expandedSections, setExpandedSections] = useState(() =>
    checklistSections.reduce((acc, section) => {
      acc[section.title] = false;
      return acc;
    }, {})
  );
  const [expandedEntries, setExpandedEntries] = useState({});

  const expandAllSections = () => {
    setExpandedSections(
      checklistSections.reduce((acc, section) => {
        acc[section.title] = true;
        return acc;
      }, {})
    );
  };

  const collapseAllSections = () => {
    setExpandedSections(
      checklistSections.reduce((acc, section) => {
        acc[section.title] = false;
        return acc;
      }, {})
    );
  };

  const expandAllEntries = () => {
    setExpandedEntries(
      entries.reduce((acc, entry) => {
        acc[entry.id] = true;
        return acc;
      }, {})
    );
  };

  const collapseAllEntries = () => {
    setExpandedEntries({});
  };

  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    return new Date(isoString).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const stats = useMemo(() => {
    const total = entries.length;
    const completed = entries.filter((entry) => entry.items && Object.values(entry.items).some((item) => item.value === 'yes')).length;
    return { total, completed };
  }, [entries]);

  const completeness = useMemo(() => calculateCompleteness(form.items), [form.items]);

  const filteredCountryOptions = useMemo(() => {
    const query = form.country.trim().toLowerCase();
    if (!query) {
      return countryOptions;
    }

    return countryOptions.filter((country) => country.toLowerCase().includes(query));
  }, [form.country]);

  const fetchEntries = async (query = '') => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/entries?search=${encodeURIComponent(query)}`);
      const data = await response.json();
      setEntries(data);
    } catch (error) {
      setMessage('Unable to load saved entries right now.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearch(value);
    fetchEntries(value);
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleCountryInputChange = (event) => {
    const value = event.target.value;
    setForm((current) => ({
      ...current,
      country: value,
      geounit: ''
    }));
    setShowCountrySuggestions(true);
  };

  const handleCountrySelect = (country) => {
    setForm((current) => ({
      ...current,
      country,
      geounit: countryToGeounit[country] || ''
    }));
    setShowCountrySuggestions(false);
  };

  const handleCountryBlur = () => {
    window.setTimeout(() => {
      setShowCountrySuggestions(false);
    }, 120);

    const canonicalCountry = normalizeCountryName(form.country);
    if (canonicalCountry) {
      setForm((current) => ({
        ...current,
        country: canonicalCountry,
        geounit: countryToGeounit[canonicalCountry] || ''
      }));
    }
  };

  const handleNumericChange = (event) => {
    const { name, value } = event.target;
    if (value === '' || /^\d*$/.test(value)) {
      setForm((current) => ({ ...current, [name]: value }));
    }
  };

  const handleItemChange = (id, field, value) => {
    setForm((current) => ({
      ...current,
      items: {
        ...current.items,
        [id]: {
          ...current.items[id],
          [field]: value
        }
      }
    }));
  };

  const resetForm = () => {
    setForm({ ...initialForm, items: { ...initialForm.items } });
    setSelectedEntryId('');
    setMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const payload = {
      ...form,
      completeness: calculateCompleteness(form.items),
      items: Object.entries(form.items).reduce((acc, [key, value]) => {
        acc[key] = value;
        return acc;
      }, {}),
      updatedAt: new Date().toISOString()
    };

    try {
      const response = selectedEntryId
        ? await fetch(`/api/entries/${selectedEntryId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          })
        : await fetch('/api/entries', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });

      const result = await response.json();
      setMessage(selectedEntryId ? 'Entry updated and saved.' : 'Entry saved to the JSON database.');
      setSelectedEntryId(result.id);
      fetchEntries(search);
      if (!selectedEntryId) {
        setForm((current) => ({ ...current, assessmentName: '', projectName: '', pic: '', country: '', geounit: '', numberOfWells: '' }));
      }
    } catch (error) {
      setMessage('The entry could not be saved.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadEntry = (entry) => {
    setSelectedEntryId(entry.id);
    setForm({
      ...entry,
      items: entry.items || initialForm.items
    });
    setMessage('Loaded existing entry for editing.');
  };

  const toggleSection = (title) => {
    setExpandedSections((current) => ({
      ...current,
      [title]: !current[title]
    }));
  };

  const toggleEntry = (id) => {
    setExpandedEntries((current) => ({
      ...current,
      [id]: !current[id]
    }));
  };

  return (
    <div className="app-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">DIF Pre-Ingestion Assessment</p>
          <h1>DIF checklist</h1>
          <p>This form replicates the original Excel checklist categories and row items exactly, with radio responses and remark fields.</p>
        </div>
      </header>

      <main className="content-grid">
        <section className="panel form-panel">
          <div className="panel-heading">
            <h2>{selectedEntryId ? 'Edit entry' : 'New entry'}</h2>
            <button type="button" className="ghost-btn" onClick={resetForm}>Reset</button>
          </div>

          <form onSubmit={handleSubmit} className="checklist-form">
            <div className="metadata-grid">
              <label>
                Customer
                <input name="projectName" value={form.projectName} onChange={handleFieldChange} required />
              </label>
              <label>
                PIC
                <input name="pic" value={form.pic} onChange={handleFieldChange} />
              </label>
              <label>
                Country
                <div className="country-input-wrap">
                  <input
                    name="country"
                    value={form.country}
                    onChange={handleCountryInputChange}
                    onFocus={() => setShowCountrySuggestions(true)}
                    onBlur={handleCountryBlur}
                    placeholder="Type or select a country"
                  />
                  {showCountrySuggestions && filteredCountryOptions.length > 0 ? (
                    <div className="country-suggestions" role="listbox">
                      {filteredCountryOptions.map((country) => (
                        <button
                          key={country}
                          type="button"
                          className="country-suggestion"
                          onMouseDown={(event) => {
                            event.preventDefault();
                            handleCountrySelect(country);
                          }}
                        >
                          {country}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </label>
              <label>
                Geounit
                <input name="geounit" value={form.geounit} readOnly />
              </label>
              <label>
                Number of wells
                <input type="number" min="0" name="numberOfWells" value={form.numberOfWells} onChange={handleNumericChange} />
              </label>
              <label>
                Data Residency Check
                <select name="dataResidency" value={form.dataResidency} onChange={handleFieldChange}>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="na">N/A</option>
                </select>
              </label>
            </div>

            {checklistSections.map((section) => {
              const isOpen = expandedSections[section.title];
              return (
                <div key={section.title} className="section-block">
                  <button type="button" className="section-toggle" onClick={() => toggleSection(section.title)}>
                    <span>{section.title}</span>
                    <span className={`toggle-icon ${isOpen ? 'open' : ''}`}>&#9656;</span>
                  </button>
                  {isOpen ? (
                    <div className="section-content">
                      {section.items.length === 0 ? (
                        <p className="section-note">This category is included in the original checklist as a section heading.</p>
                      ) : (
                        section.items.map((item) => (
                          <div key={item.id} className="checklist-row">
                            <div className="checklist-label">
                              <strong>{item.label}</strong>
                              {item.description ? <p>{item.description}</p> : null}
                            </div>
                            <div className="radio-row">
                              {['yes', 'no', 'na'].map((value) => (
                                <label key={value} className="radio-pill">
                                  <input
                                    type="radio"
                                    name={item.id}
                                    value={value}
                                    checked={form.items[item.id]?.value === value}
                                    onChange={() => handleItemChange(item.id, 'value', value)}
                                  />
                                  <span>{value === 'na' ? 'N/A' : value.toUpperCase()}</span>
                                </label>
                              ))}
                            </div>
                            <textarea
                              className="remark-input"
                              rows={3}
                              value={form.items[item.id]?.remark || ''}
                              onChange={(event) => handleItemChange(item.id, 'remark', event.target.value)}
                              placeholder="Remarks"
                            />
                          </div>
                        ))
                      )}
                    </div>
                  ) : null}
                </div>
              );
            })}

            {message ? <p className="message">{message}</p> : null}
            <div className="form-actions">
              <button type="submit" disabled={isLoading}>{isLoading ? 'Saving…' : 'Save entry'}</button>
            </div>
          </form>
        </section>

        <aside className="panel list-panel">
          <div className="panel-heading">
            <h2>Saved entries</h2>
          </div>
          <label className="search-box">
            <span>Search</span>
            <input value={search} onChange={handleSearch} placeholder="Search project, PIC, customer" />
          </label>

          {isLoading ? <p className="loading">Loading…</p> : null}
          {!isLoading && entries.length === 0 ? <p className="empty-state">No saved entries yet.</p> : null}

          <div className="entry-list">
            {entries.map((entry) => {
              const isOpen = expandedEntries[entry.id];
              return (
                <div key={entry.id} className={`entry-card ${entry.id === selectedEntryId ? 'active' : ''}`}>
                  <button type="button" className="entry-summary" onClick={() => toggleEntry(entry.id)}>
                    <div>
                      <strong>{entry.projectName || 'Untitled project'}</strong>
                      <span className="entry-date">Created {formatDate(entry.createdAt)}</span>
                    </div>
                    <span className={`toggle-icon ${isOpen ? 'open' : ''}`}>&#9656;</span>
                  </button>
                  {isOpen ? (
                    <div className="entry-details">
                      <p><strong>Customer:</strong> {entry.projectName || 'N/A'}</p>
                      <p><strong>PIC:</strong> {entry.pic || 'N/A'}</p>
                      <p><strong>Country:</strong> {entry.country || 'N/A'}</p>
                      <p><strong>Geounit:</strong> {entry.geounit || 'N/A'}</p>
                      <p><strong>Completeness:</strong> {entry.completeness ?? calculateCompleteness(entry.items || {})}%</p>
                      <p><strong>Created:</strong> {formatDate(entry.createdAt)}</p>
                      <p><strong>Updated:</strong> {formatDate(entry.updatedAt)}</p>
                      {entry.updateHistory && entry.updateHistory.length > 0 ? (
                        <div className="update-history">
                          <strong>Update history</strong>
                          <ul>
                            {entry.updateHistory.map((history, index) => (
                              <li key={index}>
                                <div className="history-time">{formatDate(history.updatedAt)}</div>
                                <div className="history-fields">
                                  {history.fields.map((field, fieldIndex) => (
                                    <div key={fieldIndex} className="history-field">
                                      <strong>{field.key}</strong>
                                      <span>from: {JSON.stringify(field.before)}</span>
                                      <span>to: {JSON.stringify(field.after)}</span>
                                    </div>
                                  ))}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                      <div className="entry-actions">
                        <button type="button" className="load-btn" onClick={() => loadEntry(entry)}>Edit</button>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
