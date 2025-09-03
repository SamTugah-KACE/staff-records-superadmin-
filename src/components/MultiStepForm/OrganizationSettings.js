import React, { useState } from 'react';
import './OrganizationSettings.css';

const OrganizationSettings = ({ onSettingsData, onNext, onSkip, onPrevious }) => {
  const [settingsDropdownOpen, setSettingsDropdownOpen] = useState(false);
  
  // Email settings states
  const [emailDropdownOpen, setEmailDropdownOpen] = useState(false);
  const [provider, setProvider] = useState('');
  const [customProvider, setCustomProvider] = useState('');
  const [showCustomProvider, setShowCustomProvider] = useState(false);
  const [host, setHost] = useState('');
  const [port, setPort] = useState('');
  const [customPort, setCustomPort] = useState('');
  const [showCustomPort, setShowCustomPort] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [useTls, setUseTls] = useState('');
  const [defaultFrom, setDefaultFrom] = useState('');
  const [logoPath, setLogoPath] = useState('');
  const [emailapiKey, setEmailApiKey] = useState('');
  const [savedCustomProvider, setSavedCustomProvider] = useState('');
  const [savedCustomPort, setSavedCustomPort] = useState('');

  // SMS settings state
  const [smsDropdownOpen, setsmsDropdownOpen] = useState(false);
  const [baseUrl, setBaseUrl] = useState('');
  const [defaultsender, setDefaultSender] = useState('');
  const [defaultUseCase, setDefaultUseCase] = useState('');
  const [timeout, setTimeout] = useState('');
  const [smsapiKey, setsmsApiKey] = useState('');

  // Other settings states
  const [otherDropdownOpen, setOtherDropdownOpen] = useState(false);
  const [otherSettings, setOtherSettings] = useState('');
  const [configure, setConfigure] = useState('');

  const handleNextSkip = () => {
    const settingsData = {
      emailSettings: {
        provider: showCustomProvider ? customProvider : provider,
        host: host,
        port: showCustomPort ? customPort : port,
        username: username,
        password: password,
        use_tls: useTls,
        default_from: defaultFrom,
        logo_path: logoPath,
        api_key: emailapiKey
      },
      smsSettings: {
        base_url: baseUrl,
        api_key: smsapiKey,
        default_sender: defaultsender,
        default_use_case: defaultUseCase,
        timeout: timeout
      },

      other: {
        settings: otherSettings,
        configure: configure
      }
      
    }
    
    // Send data to parent component
    if (onSettingsData) {
      onSettingsData(settingsData);
    }
    
    console.log('Settings Data (JSON):', JSON.stringify(settingsData, null, 2));
    
    // Move to next step (this allows skipping if fields are empty)
    if (onNext) {
      onNext();
    }
  };

  const handlePrevious = () => {
    if (onPrevious) {
      onPrevious();
    }
  };

  const toggleSettingsDropdown = () => {
    setSettingsDropdownOpen(!settingsDropdownOpen);
  };

  const toggleEmailDropdown = () => {
    setEmailDropdownOpen(!emailDropdownOpen);
  };

  const toggleSmsDropdown = () => {
    setsmsDropdownOpen(!smsDropdownOpen);
  };

  const toggleOtherDropdown = () => {
    setOtherDropdownOpen(!otherDropdownOpen);
  };

  const handleProviderChange = (value) => {
    setProvider(value);
    if (value === 'other') {
      setShowCustomProvider(true);
    } else {
      setShowCustomProvider(false);
      setCustomProvider('');
    }
  };

  const handlePortChange = (value) => {
    setPort(value);
    if (value === 'other') {
      setShowCustomPort(true);
    } else {
      setShowCustomPort(false);
      setCustomPort('');
    }
  };

  const handleUsernameChange = (value) => {
    setUsername(value);
    setDefaultFrom(value); 
  };

  const saveCustomProvider = () => {
    if (customProvider.trim()) {
      setSavedCustomProvider(customProvider.trim());
      setProvider(customProvider.trim());
      setShowCustomProvider(false);
      setCustomProvider('');
    }
  };

  const saveCustomPort = () => {
    if (customPort.trim()) {
      setSavedCustomPort(customPort.trim());
      setPort(customPort.trim());
      setShowCustomPort(false);
      setCustomPort('');
    }
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <div className="header-indicator"></div>
        <h2 className="header-title">Settings</h2>
      </div>

      <div className="settings-content">
        {/* Main Settings Dropdown */}
        <div className="form-group">
          <div className="dropdown-container">
            <button
              type="button"
              className="dropdown-button main-settings-button"
              onClick={toggleSettingsDropdown}
            >
              <span>Settings Configuration</span>
              <svg
                className={`dropdown-icon ${settingsDropdownOpen ? 'rotated' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <polyline points="6,9 12,15 18,9"></polyline>
              </svg>
            </button>

            {/* Settings Dropdown Content */}
            {settingsDropdownOpen && (
              <div className="dropdown-form main-settings-form">
                <div className="dropdown-content">
                  
                  {/* Email Settings */}
                  <div className="form-group">
                    <label className="form-label">Email Settings</label>
                    <div className="dropdown-container">
                      <button
                        type="button"
                        className="dropdown-button"
                        onClick={toggleEmailDropdown}
                      >
                        <span>Configure Email Settings</span>
                        <svg
                          className={`dropdown-icon ${emailDropdownOpen ? 'rotated' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="6,9 12,15 18,9"></polyline>
                        </svg>
                      </button>

                      {emailDropdownOpen && (
                        <div className="dropdown-form email-settings-form">
                          <div className="dropdown-content">
                            
                            {/* Provider */}
                            <div className="form-group">
                              <label className="form-label">Provider</label>
                              <select
                                className="form-select"
                                value={provider}
                                onChange={(e) => handleProviderChange(e.target.value)}
                              >
                                <option value="">Select Provider</option>
                                <option value="smtp">SMTP</option>
                                <option value="sendgrid">SendGrid</option>
                                {savedCustomProvider && (
                                  <option value={savedCustomProvider}>{savedCustomProvider}</option>
                                )}
                                <option value="other">Other</option>
                              </select>

                              {showCustomProvider && (
                                <div className="custom-field-container">
                                  <textarea
                                    className="form-textarea custom-provider"
                                    value={customProvider}
                                    onChange={(e) => setCustomProvider(e.target.value)}
                                    placeholder="Enter custom provider"
                                    rows="2"
                                  />
                                  <button
                                    type="button"
                                    className="save-custom-button"
                                    onClick={saveCustomProvider}
                                    disabled={!customProvider.trim()}
                                  >
                                    Save
                                  </button>
                                </div>
                              )}
                            </div>

                            {/* Host */}
                            <div className="form-group">
                              <label className="form-label">Host</label>
                              <input
                                type="text"
                                className="form-input"
                                value={host}
                                onChange={(e) => setHost(e.target.value)}
                                placeholder="Enter host"
                              />
                            </div>

                            {/* Port */}
                            <div className="form-group">
                              <label className="form-label">Port</label>
                              <select
                                className="form-select"
                                value={port}
                                onChange={(e) => handlePortChange(e.target.value)}
                              >
                                <option value="">Select Port</option>
                                <option value="587">587</option>
                                <option value="467">467</option>
                                {savedCustomPort && (
                                  <option value={savedCustomPort}>{savedCustomPort}</option>
                                )}
                                <option value="other">Other</option>
                              </select>

                              {showCustomPort && (
                                <div className="custom-field-container">
                                  <textarea
                                    className="form-textarea custom-port"
                                    value={customPort}
                                    onChange={(e) => setCustomPort(e.target.value)}
                                    placeholder="Enter custom port"
                                    rows="2"
                                  />
                                  <button
                                    type="button"
                                    className="save-custom-button"
                                    onClick={saveCustomPort}
                                    disabled={!customPort.trim()}
                                  >
                                    Save
                                  </button>
                                </div>
                              )}
                            </div>

                            {/* Username */}
                            <div className="form-group">
                              <label className="form-label">Username</label>
                              <input
                                type="text"
                                className="form-input"
                                value={username}
                                onChange={(e) => handleUsernameChange(e.target.value)}
                                placeholder="Enter username"
                              />
                            </div>

                            {/* Password */}
                            <div className="form-group">
                              <label className="form-label">Password</label>
                              <input
                                type="password"
                                className="form-input"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                              />
                            </div>

                            {/* Use TLS */}
                            <div className="form-group">
                              <label className="form-label">Use TLS</label>
                              <select
                                className="form-select"
                                value={useTls}
                                onChange={(e) => setUseTls(e.target.value)}
                              >
                                <option value="">Select TLS Option</option>
                                <option value="true">True</option>
                                <option value="false">False</option>
                              </select>
                            </div>

                            {/* Default From */}
                            <div className="form-group">
                              <label className="form-label">Default From</label>
                              <input
                                type="text"
                                className="form-input readonly-field"
                                value={defaultFrom}
                                placeholder="Auto-populated from username"
                                readOnly
                              />
                            </div>

                            {/* Logo Path */}
                            <div className="form-group">
                              <label className="form-label">Logo Path</label>
                              <input
                                type="text"
                                className="form-input"
                                value={logoPath}
                                onChange={(e) => setLogoPath(e.target.value)}
                                placeholder="Enter logo path"
                              />
                            </div>

                            {/* Email API Key */}
                            <div className="form-group">
                              <label className="form-label">API Key</label>
                              <input
                                type="text"
                                className="form-input"
                                value={emailapiKey}
                                onChange={(e) => setEmailApiKey(e.target.value)}
                                placeholder="Enter API key"
                              />
                            </div>

                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* SMS Settings */}
                  <div className="form-group">
                    <label className="form-label">SMS Settings</label>
                    <div className="dropdown-container">
                      <button
                        type="button"
                        className="dropdown-button"
                        onClick={toggleSmsDropdown}
                      >
                        <span>Configure SMS Settings</span>
                        <svg
                          className={`dropdown-icon ${smsDropdownOpen ? 'rotated' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="6,9 12,15 18,9"></polyline>
                        </svg>
                      </button>

                      {smsDropdownOpen && (
                        <div className="dropdown-form">
                          <div className="dropdown-content">

                            {/* BASE URL */}
                            <div className="form-group">
                              <label className="form-label">Base URL</label>
                              <input
                                type="text"
                                className="form-input"
                                value={baseUrl}
                                onChange={(e) => setBaseUrl(e.target.value)}
                                placeholder="Enter Base URL"
                              />
                            </div>

                            {/* API Key */}
                            <div className="form-group">
                              <label className="form-label">API Key</label>
                              <input
                                type="text"
                                className="form-input"
                                value={smsapiKey}
                                onChange={(e) => setsmsApiKey(e.target.value)}
                                placeholder="Enter API Key"
                              />
                            </div>

                            {/* Default Sender */}
                            <div className="form-group">
                              <label className="form-label">Default Sender</label>
                              <input
                                type="text"
                                className="form-input"
                                value={defaultsender}
                                onChange={(e) => setDefaultSender(e.target.value)}
                                placeholder="Enter Default Sender"
                              />
                            </div>

                            {/* Default Use Case */}
                            <div className="form-group">
                              <label className="form-label">Default Use Case</label>
                              <input
                                type="text"
                                className="form-input"
                                value={defaultUseCase}
                                onChange={(e) => setDefaultUseCase(e.target.value)}
                                placeholder="Enter Use Case"
                              />
                            </div>

                            {/* Timeout */}
                            <div className="form-group">
                              <label className="form-label">Timeout</label>
                              <input
                                type="text"
                                className="form-input"
                                value={timeout}
                                onChange={(e) => setTimeout(e.target.value)}
                                placeholder="Enter Timeout"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Other Settings */}
                  <div className="form-group">
                    <label className="form-label">Other</label>
                    <div className="dropdown-container">
                      <button
                        type="button"
                        className="dropdown-button"
                        onClick={toggleOtherDropdown}
                      >
                        <span>Configure Other Settings</span>
                        <svg
                          className={`dropdown-icon ${otherDropdownOpen ? 'rotated' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="6,9 12,15 18,9"></polyline>
                        </svg>
                      </button>

                      {otherDropdownOpen && (
                        <div className="dropdown-form">
                          <div className="dropdown-content">
                            <div className="form-group">
                              <label className="form-label">Settings</label>
                              <input
                                type="text"
                                className="form-input"
                                value={otherSettings}
                                onChange={(e) => setOtherSettings(e.target.value)}
                                placeholder="Enter settings"
                              />
                            </div>

                            <div className="form-group">
                              <label className="form-label">Configure</label>
                              <textarea
                                className="form-textarea"
                                value={configure}
                                onChange={(e) => setConfigure(e.target.value)}
                                placeholder="Enter configuration details"
                                rows="4"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Previous/Next-Skip Buttons */}
      <div className="button-container">
        <button
          type="button"
          className="previous-button"
          onClick={handlePrevious}
        >
          Previous
        </button>
        <button
          type="button"
          className="next-skip-button"
          onClick={handleNextSkip}
        >
          Next/Skip
        </button>
      </div>
    </div>
  );
};

export default OrganizationSettings;