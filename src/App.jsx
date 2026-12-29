
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'https://ai-sahayak-backend.onrender.com'

const translations = {
  en: {
    tagline: 'Your Government Scheme Assistant',
    heading: 'Find Government Schemes Made for You.',
    intro: 'Discover scholarships and government schemes, check your eligibility and understand how to apply.',
    searchPlaceholder: 'Search scholarships or government schemes...',
    search: 'Search',
    searching: 'Searching...',
    searchResults: 'Search Results',
    noResults: 'No matching schemes found.',
    visit: 'Visit Official Portal →',
    save: '♡ Save Scheme',
    remove: 'Remove Saved',
    saved: '⭐ My Saved Schemes',
    savedIntro: 'Your bookmarked government schemes.',
    noSaved: 'You have not saved any schemes yet.',
    eligibility: '🎓 Check Your Eligibility',
    eligibilityIntro: 'Enter basic details to explore potentially relevant schemes.',
    education: 'Education Level',
    selectEducation: 'Select education',
    school: 'School Student',
    college: 'College Student',
    other: 'Other',
    state: 'State',
    selectState: 'Select state',
    income: 'Annual Family Income (₹)',
    incomePlaceholder: 'Enter annual family income',
    check: 'Check Matching Schemes',
    potential: 'Potentially Relevant Schemes',
    disclaimer: 'These are preliminary demo suggestions, not confirmed eligibility. Verify official criteria before applying.',
    noMatch: 'No matching demo suggestions found.',
    documents: '📄 Document Checklist',
    documentIntro: 'Select a scheme to explore its document checklist.',
    selectScheme: 'Select Scheme',
    chooseScheme: 'Choose a scheme',
    checklistNote: 'Illustrative checklist. Confirm exact requirements on the official portal before applying.',
    checked: 'Checked:',
    loading: 'Loading schemes...',
    error: 'Unable to connect to the backend. Please try again.',
    invalid: 'Please enter valid details first!',
    criteria: 'Check Official Criteria →'
  },
  hi: {
    tagline: 'आपका सरकारी योजना सहायक',
    heading: 'अपने लिए सही सरकारी योजनाएँ खोजें।',
    intro: 'छात्रवृत्ति और सरकारी योजनाएँ खोजें, अपनी पात्रता जाँचें और आवेदन की प्रक्रिया समझें।',
    searchPlaceholder: 'छात्रवृत्ति या सरकारी योजना खोजें...',
    search: 'खोजें',
    searching: 'खोज रहे हैं...',
    searchResults: 'खोज के परिणाम',
    noResults: 'कोई संबंधित योजना नहीं मिली।',
    visit: 'आधिकारिक पोर्टल देखें →',
    save: '♡ योजना सेव करें',
    remove: 'सेव हटाएँ',
    saved: '⭐ मेरी सेव की गई योजनाएँ',
    savedIntro: 'आपकी सेव की गई सरकारी योजनाएँ।',
    noSaved: 'अभी तक आपने कोई योजना सेव नहीं की है।',
    eligibility: '🎓 अपनी पात्रता जाँचें',
    eligibilityIntro: 'संबंधित योजनाएँ देखने के लिए अपनी सामान्य जानकारी भरें।',
    education: 'शिक्षा का स्तर',
    selectEducation: 'शिक्षा चुनें',
    school: 'स्कूल विद्यार्थी',
    college: 'कॉलेज विद्यार्थी',
    other: 'अन्य',
    state: 'राज्य',
    selectState: 'राज्य चुनें',
    income: 'परिवार की वार्षिक आय (₹)',
    incomePlaceholder: 'वार्षिक पारिवारिक आय लिखें',
    check: 'संबंधित योजनाएँ देखें',
    potential: 'संभावित संबंधित योजनाएँ',
    disclaimer: 'ये केवल शुरुआती डेमो सुझाव हैं, पक्की पात्रता नहीं। आवेदन से पहले आधिकारिक नियम जाँचें।',
    noMatch: 'कोई संबंधित डेमो सुझाव नहीं मिला।',
    documents: '📄 दस्तावेज़ चेकलिस्ट',
    documentIntro: 'दस्तावेज़ों की सूची देखने के लिए योजना चुनें।',
    selectScheme: 'योजना चुनें',
    chooseScheme: 'एक योजना चुनें',
    checklistNote: 'यह केवल उदाहरण सूची है। आवेदन से पहले आधिकारिक पोर्टल पर सही दस्तावेज़ जाँचें।',
    checked: 'जाँचे गए:',
    loading: 'योजनाएँ लोड हो रही हैं...',
    error: 'बैकएंड से कनेक्शन नहीं हो पाया। कृपया दोबारा कोशिश करें।',
    invalid: 'कृपया पहले सही जानकारी भरें!',
    criteria: 'आधिकारिक पात्रता देखें →'
  }
}

function App() {
  const [language, setLanguage] = useState('en')
  const t = translations[language]

  const [schemes, setSchemes] = useState([])
  const [savedSchemes, setSavedSchemes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('savedSchemes')) || []
    } catch {
      return []
    }
  })

  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [search, setSearch] = useState('')
  const [results, setResults] = useState([])
  const [searched, setSearched] = useState(false)
  const [searchLoading, setSearchLoading] = useState(false)

  const [education, setEducation] = useState('')
  const [state, setState] = useState('')
  const [income, setIncome] = useState('')
  const [eligibilityResults, setEligibilityResults] = useState([])
  const [eligibilityChecked, setEligibilityChecked] = useState(false)

  const [selectedScheme, setSelectedScheme] = useState('')
  const [checkedDocuments, setCheckedDocuments] = useState([])

  useEffect(() => {
    async function fetchSchemes() {
      try {
        setLoading(true)
        setApiError('')

        const response = await fetch(`${API_URL}/schemes`)

        if (!response.ok) {
          throw new Error('Unable to load schemes')
        }

        const data = await response.json()
        setSchemes(data)
      } catch (error) {
        console.error('Backend error:', error)
        setApiError(t.error)
      } finally {
        setLoading(false)
      }
    }

    fetchSchemes()
  }, [])

  async function handleSearch() {
    const query = search.trim()

    if (!query) {
      setResults([])
      setSearched(false)
      return
    }

    try {
      setSearchLoading(true)

      const response = await fetch(
        `${API_URL}/search?q=${encodeURIComponent(query)}`
      )

      if (!response.ok) {
        throw new Error('Search failed')
      }

      const data = await response.json()
      setResults(data)
      setSearched(true)
    } catch (error) {
      console.error('Search error:', error)
      setResults([])
      setSearched(true)
    } finally {
      setSearchLoading(false)
    }
  }

  function toggleSavedScheme(scheme) {
    setSavedSchemes((previous) => {
      const alreadySaved = previous.some(
        (item) => item.id === scheme.id
      )

      const updated = alreadySaved
        ? previous.filter((item) => item.id !== scheme.id)
        : [...previous, scheme]

      localStorage.setItem('savedSchemes', JSON.stringify(updated))
      return updated
    })
  }

  function isSaved(scheme) {
    return savedSchemes.some((item) => item.id === scheme.id)
  }

  function checkEligibility() {
    if (
      !education ||
      !state ||
      income === '' ||
      Number(income) < 0 ||
      !Number.isFinite(Number(income))
    ) {
      alert(t.invalid)
      return
    }

    const matched = schemes.filter((scheme) => {
      if (scheme.name === 'UP Scholarship') {
        return state === 'Uttar Pradesh' && education !== 'Other'
      }

      if (scheme.name === 'National Scholarship Portal') {
        return education !== 'Other'
      }

      if (scheme.name === 'PM Vidyalaxmi') {
        return education === 'College'
      }

      return false
    })

    setEligibilityResults(matched)
    setEligibilityChecked(true)
  }

  function toggleDocument(document) {
    setCheckedDocuments((previous) =>
      previous.includes(document)
        ? previous.filter((item) => item !== document)
        : [...previous, document]
    )
  }

  const currentScheme = schemes.find(
    (scheme) => scheme.name === selectedScheme
  )

  return (
    <div className="app">

      <nav className="navbar">
        <h2>🇮🇳 AI Sahayak</h2>

        <div>
          <button
            onClick={() => setLanguage('hi')}
            disabled={language === 'hi'}
          >
            हिंदी
          </button>

          <button
            onClick={() => setLanguage('en')}
            disabled={language === 'en'}
          >
            English
          </button>
        </div>
      </nav>

      <main className="hero">

        <span className="tag">{t.tagline}</span>

        <h1>{t.heading}</h1>

        <p>{t.intro}</p>

        <div className="search-box">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearch()
            }}
            placeholder={t.searchPlaceholder}
          />

          <button
            onClick={handleSearch}
            disabled={searchLoading}
          >
            {searchLoading ? t.searching : t.search}
          </button>
        </div>

        {searched && (
          <section className="results">
            <h2>{t.searchResults}</h2>

            {results.length > 0 ? (
              results.map((scheme) => (
                <div className="feature-card" key={scheme.id}>
                  <h3>{scheme.name}</h3>
                  <p>{scheme.description}</p>

                  <a
                    href={scheme.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.visit}
                  </a>

                  <button onClick={() => toggleSavedScheme(scheme)}>
                    {isSaved(scheme) ? t.remove : t.save}
                  </button>
                </div>
              ))
            ) : (
              <p>{t.noResults}</p>
            )}
          </section>
        )}

      </main>

      <section className="results">
        <h2>{t.saved}</h2>
        <p>{t.savedIntro}</p>

        {savedSchemes.length > 0 ? (
          savedSchemes.map((scheme) => (
            <div className="feature-card" key={scheme.id}>
              <h3>{scheme.name}</h3>
              <p>{scheme.description}</p>

              <a
                href={scheme.link}
                target="_blank"
                rel="noreferrer"
              >
                {t.visit}
              </a>

              <button onClick={() => toggleSavedScheme(scheme)}>
                {t.remove}
              </button>
            </div>
          ))
        ) : (
          <p>{t.noSaved}</p>
        )}
      </section>

      <section className="eligibility">

        <h2>{t.eligibility}</h2>
        <p>{t.eligibilityIntro}</p>

        <div className="eligibility-form">

          <label>{t.education}</label>

          <select
            value={education}
            onChange={(e) => setEducation(e.target.value)}
          >
            <option value="">{t.selectEducation}</option>
            <option value="School">{t.school}</option>
            <option value="College">{t.college}</option>
            <option value="Other">{t.other}</option>
          </select>

          <label>{t.state}</label>

          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
          >
            <option value="">{t.selectState}</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
            <option value="Bihar">Bihar</option>
            <option value="Delhi">Delhi</option>
            <option value="Other">{t.other}</option>
          </select>

          <label>{t.income}</label>

          <input
            type="number"
            min="0"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            placeholder={t.incomePlaceholder}
          />

          <button onClick={checkEligibility}>
            {t.check}
          </button>

        </div>

        {eligibilityChecked && (
          <div className="results">

            <h3>{t.potential}</h3>
            <p>{t.disclaimer}</p>

            {eligibilityResults.length > 0 ? (
              eligibilityResults.map((scheme) => (
                <div className="feature-card" key={scheme.id}>
                  <h3>{scheme.name}</h3>
                  <p>{scheme.description}</p>

                  <a
                    href={scheme.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.criteria}
                  </a>

                  <button onClick={() => toggleSavedScheme(scheme)}>
                    {isSaved(scheme) ? t.remove : t.save}
                  </button>
                </div>
              ))
            ) : (
              <p>{t.noMatch}</p>
            )}

          </div>
        )}

      </section>

      <section className="documents">

        <h2>{t.documents}</h2>
        <p>{t.documentIntro}</p>

        <div className="document-box">

          {loading && <p>{t.loading}</p>}
          {apiError && <p>{apiError}</p>}

          {!loading && !apiError && (
            <>
              <label>{t.selectScheme}</label>

              <select
                value={selectedScheme}
                onChange={(e) => {
                  setSelectedScheme(e.target.value)
                  setCheckedDocuments([])
                }}
              >
                <option value="">{t.chooseScheme}</option>

                {schemes.map((scheme) => (
                  <option key={scheme.id} value={scheme.name}>
                    {scheme.name}
                  </option>
                ))}
              </select>

              {currentScheme && (
                <div className="document-list">

                  <h3>{currentScheme.name}</h3>

                  <p>{t.checklistNote}</p>

                  {currentScheme.documents.map((document) => (
                    <label
                      className="document-item"
                      key={document}
                    >
                      <input
                        type="checkbox"
                        checked={checkedDocuments.includes(document)}
                        onChange={() => toggleDocument(document)}
                      />

                      <span>{document}</span>
                    </label>
                  ))}

                  <p className="progress">
                    {t.checked} {checkedDocuments.length} / {currentScheme.documents.length}
                  </p>

                  <a
                    href={currentScheme.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.visit}
                  </a>

                </div>
              )}
            </>
          )}

        </div>

      </section>

    </div>
  )
}

export default App
