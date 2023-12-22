import React from 'react';

import yaml from 'js-yaml';
import Pointer from '@assets/icons/pointer';
import Sheild from '@assets/icons/shield';
import Network from '@assets/icons/network';
import Cancel from '@assets/icons/cancel';
import GetStartedHide from './GetStartedHide.jsx';

const CHANNEL = 'latest';
const CHANNEL_LINK = `https://updater.cypherock.com/cysync-desktop/${CHANNEL}.yml`;

const platformPrefix = {
  linux: 'linux-x86_64.AppImage',
  win: 'win32-x64.exe',
  mac: 'darwin-universal.dmg'
};

export const downloadFile = async url => {
  const response = await fetch(url);

  const buffer = await response.arrayBuffer();

  const enc = new TextDecoder('utf-8');

  return enc.decode(new Uint8Array(buffer));
};

const getPlatformName = platform => {
  const macosPlatforms = ['Macintosh', 'MacIntel', 'MacPPC', 'Mac68K', 'macOS'];
  const windowsPlatforms = ['Win32', 'Win64', 'Windows', 'WinCE'];

  if (/android/i.test(platform)) {
    return 'android';
  } else if (/iphone/i.test(platform)) {
    return 'iphone';
  } else if (macosPlatforms.indexOf(platform) !== -1) {
    return 'mac';
  } else if (windowsPlatforms.indexOf(platform) !== -1) {
    return 'win';
  } else if (/Linux/.test(platform)) {
    return 'linux';
  } else {
    return null;
  }
};

export default function Tutorial() {
  /**
   * Possible values: win, mac, linux, undefined
   */
  const [platform, setPlatform] = React.useState('win');
  const [loading, setLoading] = React.useState(true);
  const [version, setVersion] = React.useState('2.0.0-beta.1');

  const fetchDownloadLink = async () => {
    const platform =
      getPlatformName(navigator?.userAgentData?.platform) ??
      getPlatformName(navigator?.platform) ??
      'other';

    setPlatform(platform);
    try {
      const versionFile = await downloadFile(CHANNEL_LINK);
      const decodedFile = yaml.load(versionFile);
      if (decodedFile.version) {
        setVersion(decodedFile.version);
      } else {
        console.error('No version found in channel link');
        console.error(decodedFile);
      }
    } catch (error) {
      console.error(error);
      console.error('Failed to fetch latest version');
    }

    setLoading(false);
  };

  React.useEffect(() => {
    fetchDownloadLink();
  }, []);

  /**
   * Get the download link for platform
   *
   * @param {('win'|'mac'|'linux')} _platform - Platform
   * @returns {string|undefined} - Download link
   */
  const getDownloadLink = _platform => {
    return `https://updater.cypherock.com/cysync-desktop/cypherock-cysync-${version}-${platformPrefix[_platform]}`;
  };

  const getOtherDownloadText = currentPlatform => {
    const allPlatforms = ['win', 'mac', 'linux'];

    const allSpans = [];
    for (const plat of allPlatforms) {
      if (plat === currentPlatform) continue;

      switch (plat) {
        case 'win':
          allSpans.push({
            component: (
              <span>
                <a href={getDownloadLink('win')}>Windows</a>
              </span>
            ),
            id: 'win'
          });
          break;
        case 'mac':
          allSpans.push({
            component: (
              <span>
                <a href={getDownloadLink('mac')}>Mac</a>
              </span>
            ),
            id: 'mac'
          });
          break;
        case 'linux':
          allSpans.push({
            component: (
              <span>
                <a href={getDownloadLink('linux')}>Linux</a>
              </span>
            ),
            id: 'linux'
          });
          break;
      }
    }

    return (
      <div className="download-other-container">
        Not your OS? Download for{' '}
        {allSpans.map((sp, index) => {
          if (index === allSpans.length - 1) {
            return <span key={sp.id}>{sp.component}</span>;
          }
          return <span key={sp.id}>{sp.component}, </span>;
        })}
      </div>
    );
  };

  const getDownloadBtn = () => {
    switch (platform) {
      case 'mac':
        return (
          <div>
            <div className="download-div">
              <a
                href={getDownloadLink('mac')}
                className="download-button-small"
              >
                Download for Mac
              </a>
            </div>
            {getOtherDownloadText('mac')}
          </div>
        );
      case 'linux':
        return (
          <div>
            <div className="download-div">
              <a
                href={getDownloadLink('linux')}
                className="download-button-small"
              >
                Download for Linux
              </a>
            </div>
            {getOtherDownloadText('linux')}
          </div>
        );
      case 'win':
      default:
        return (
          <div>
            <div className="download-div">
              <a
                href={getDownloadLink('win')}
                className="download-button-small"
              >
                Download for Windows
              </a>
            </div>
            {getOtherDownloadText('win')}
          </div>
        );
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return <div className="h-screen w-full"></div>;
  }

  if (!['win', 'mac', 'linux'].includes(platform)) {
    return <GetStartedHide />;
  }

  return (
    <main>
      <div className="total-container">
        <div className="tutorial-frame">
          <div className="frame-1">
            <div className="frame-1__container-div">
              <div className="container-fluid frame__container-1">
                <div className="row">
                  <div className="col-md-6">
                    <div className="cysync__div">
                      <h1 className="cysync">cySync</h1>
                      <h2 className="cysync-label">
                        Easy to Transact your Crypto
                      </h2>
                      {getDownloadBtn()}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <img
                      src="/assets/old/tutorial_background.png"
                      style={{
                        height: '90%',
                        marginTop: '-65px'
                      }}
                      alt="cysync screen"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="frame-2">
            <div className="frame-2__container-div">
              <div className="container-fluid frame__container-2">
                <div className="tutorial-divider__div">
                  <div className="tutorial-divider" />
                </div>
                <div className="cysync-heading">
                  <b>Get Benefits with cySync App</b>
                </div>
                <div className="row benefits-row">
                  <div className="benefit-div">
                    <Pointer style={{ fontSize: '50' }} />
                    <div className="benefit-text">Easy to Use </div>
                  </div>
                  <div className="benefit-div">
                    <Sheild
                      style={{
                        fontSize: '50',
                        fill: 'none'
                      }}
                    />
                    <div className="benefit-text">Less Steps More Secure </div>
                  </div>
                  <div className="benefit-div">
                    <Network
                      style={{
                        fontSize: '50',
                        fill: 'none'
                      }}
                    />
                    <div className="benefit-text">Easy to send & receive </div>
                  </div>
                  <div className="benefit-div">
                    <Cancel
                      style={{
                        fontSize: '50',
                        fill: 'none'
                      }}
                    />
                    <div className="benefit-text">Single point of failure </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="frame-3">
            <div className="frame-3__container-div">
              <div className="container-fluid frame__container-3">
                <div className="tutorial-heading">
                  Get start With following Steps{' '}
                </div>
              </div>

              <div className="container-fluid step-container">
                <div className="step-label__div">
                  <div className="step-label">1</div>
                </div>
                <div className="row">
                  <div className="col-md-5">
                    <div className="step-heading__div">
                      <div className="step-heading">
                        <b>Connect Cypherock X1 with the cySync App</b>
                      </div>
                    </div>
                    <div className="step-info__div">
                      <div className="step-info__text">
                        Connect the X1 vault with your PC and follow the
                        instructions as on the X1 wallet.
                      </div>
                    </div>
                  </div>
                  <div className="col-md-7">
                    <img
                      src="/assets/old/getStarted1.png"
                      style={{
                        width: '100%',
                        marginRight: '50px'
                      }}
                      alt="cysync screen"
                    />
                  </div>
                </div>
              </div>
              <div className="container-fluid step-container">
                <div className="step-label__div">
                  <div className="step-label">2</div>
                </div>
                <div className="row">
                  <div className="col-md-5">
                    <div className="step-heading__div">
                      <div className="step-heading">
                        <b>Authenticate the Cypherock X1 Wallet</b>
                      </div>
                    </div>
                    <div className="step-info__div">
                      <div className="step-info__text">
                        Authenticate the Cypherock X1 Wallet for it's genuinity.
                      </div>
                    </div>
                  </div>
                  <div className="col-md-7">
                    <img
                      src="/assets/old/getStarted2.png"
                      style={{
                        width: '100%',
                        marginRight: '50px'
                      }}
                      alt="cysync screen"
                    />
                  </div>
                </div>
              </div>
              <div className="container-fluid step-container">
                <div className="step-label__div">
                  <div className="step-label">3</div>
                </div>
                <div className="row">
                  <div className="col-md-5">
                    <div className="step-heading__div">
                      <div className="step-heading">
                        <b>Authenticate X1 cards</b>
                      </div>
                    </div>
                    <div className="step-info__div">
                      <div className="step-info__text">
                        Authenticate the X1 cards one by one to check their
                        genuinity.
                      </div>
                    </div>
                  </div>
                  <div className="col-md-7">
                    <img
                      src="/assets/old/getStarted3.png"
                      style={{
                        width: '100%',
                        marginRight: '50px'
                      }}
                      alt="cysync screen"
                    />
                  </div>
                </div>
              </div>
              <div className="container-fluid step-container">
                <div className="step-label__div">
                  <div className="step-label">4</div>
                </div>
                <div className="row">
                  <div className="col-md-5">
                    <div className="step-heading__div">
                      <div className="step-heading">
                        <b>Upgrade the Cypherock X1 firmware</b>
                      </div>
                    </div>
                    <div className="step-info__div">
                      <div className="step-info__text">
                        Wait till the CySync app uploads the latest firmware to
                        the X1 vault. Do not remove the device while the
                        firmware is uploaded.
                      </div>
                    </div>
                  </div>
                  <div className="col-md-7">
                    <img
                      src="/assets/old/getStarted4.png"
                      style={{
                        width: '100%',
                        marginRight: '50px'
                      }}
                      alt="cysync screen"
                    />
                  </div>
                </div>
              </div>
              <div className="download-div">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      marginTop: '120px'
                    }}
                  >
                    <div className="download-heading">
                      Now You Are Ready To Go!
                    </div>
                  </div>
                  <button className="download-button" onClick={scrollToTop}>
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="black-footer__frame">
          <div className="footer-frame__container-div"></div>
        </div>
      </div>
    </main>
  );
}
