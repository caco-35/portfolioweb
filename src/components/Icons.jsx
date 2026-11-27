import PropTypes from 'prop-types';

const iconPropTypes = {
  className: PropTypes.string,
};

export const BrandLogo = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="-10 -5 1034 1034"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      fill="currentColor"
      d="M499 226q-166 0 -280 117q-58 58 -88.5 131t-30.5 152.5t30 152t87.5 130t130 87.5t152 30t153.5 -30.5t133 -88.5q56 -55 85 -127t29 -153.5t-29.5 -154t-85.5 -128.5q-118 -118 -286 -118zM501 299q135 0 232 96q46 47 70.5 106t24.5 125q0 138 -94 230q-48 47 -108.5 72t-125 25t-124 -24.5t-106.5 -71.5t-72.5 -106.5t-25.5 -124.5t25.5 -124.5t72.5 -107.5q94 -95 231 -95zM389 502q-50 0 -83.5 33.5t-33.5 91.5t33 91t86 33q34 0 62 -17t43 -46l-49 -25q-14 34 -49 34q-27 0 -40.5 -19t-13.5 -52q0 -70 54 -70q11 0 23.5 7t20.5 25l54 -28q-32 -58 -107 -58zM621 502q-51 0 -84 33.5t-33 91.5t32.5 91t86.5 33q33 0 60.5 -17t44.5 -46l-50 -25q-14 34 -49 34q-27 0 -40.5 -19t-13.5 -52q0 -70 54 -70q11 0 23.5 7t21.5 25l52 -28q-31 -58 -105 -58z"
    />
  </svg>
);

BrandLogo.propTypes = iconPropTypes;

export const MenuIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="17" x2="20" y2="17" />
  </svg>
);
MenuIcon.propTypes = iconPropTypes;

export const CloseIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
CloseIcon.propTypes = iconPropTypes;

export const SunIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);
SunIcon.propTypes = iconPropTypes;

export const MoonIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
MoonIcon.propTypes = iconPropTypes;

export const DownloadIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);
DownloadIcon.propTypes = iconPropTypes;

export const ArrowDownIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </svg>
);
ArrowDownIcon.propTypes = iconPropTypes;

export const ArrowUpRightIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);
ArrowUpRightIcon.propTypes = iconPropTypes;

export const EyeIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
EyeIcon.propTypes = iconPropTypes;

export const SendIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);
SendIcon.propTypes = iconPropTypes;

export const MailIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);
MailIcon.propTypes = iconPropTypes;

export const CopyIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);
CopyIcon.propTypes = iconPropTypes;

export const CheckIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
CheckIcon.propTypes = iconPropTypes;

export const MapPinIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
MapPinIcon.propTypes = iconPropTypes;

export const GitHubIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.486 2 2 6.486 2 12c0 5.514 4.486 10 10 10s10-4.486 10-10c0-5.514-4.486-10-10-10Zm0 1.5c4.703 0 8.5 3.797 8.5 8.5 0 3.833-2.521 7.061-6 8.126v-2.558c0-.955-.55-1.774-1.346-2.181.774-.148 1.492-.442 2.095-.856a5.49 5.49 0 0 0 1.374-1.527c.3-.59.419-1.228.349-1.861-.07-.634-.328-1.245-.753-1.783.222-.682.47-1.88-.119-2.822-1.135 0-1.867.778-2.217 1.262a6.45 6.45 0 0 0-1.883-.3c-.646 0-1.286.101-1.885.297-.35-.484-1.082-1.259-2.215-1.259-.675 1.081-.258 2.244-.034 2.719-.453.535-.737 1.15-.828 1.793-.091.643.014 1.294.307 1.897.292.603.763 1.14 1.372 1.565a6.03 6.03 0 0 0 2.124.878c-.653.336-1.142.947-1.292 1.688h-.657c-.649 0-.9-.263-1.251-.708-.346-.444-.718-.743-1.165-.867-.241-.025-.403.158-.193.32.709.483.758 1.274 1.043 1.791.259.466.79.886 1.39.886H9.5v1.626c-3.478-1.065-6-4.293-6-8.126 0-4.703 3.797-8.5 8.5-8.5Z" />
  </svg>
);
GitHubIcon.propTypes = iconPropTypes;

export const LinkedInIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M5.75 3A2.75 2.75 0 0 0 3 5.75v12.5A2.75 2.75 0 0 0 5.75 21h12.5A2.75 2.75 0 0 0 21 18.25V5.75A2.75 2.75 0 0 0 18.25 3H5.75Zm0 1.5h12.5c.699 0 1.25.551 1.25 1.25v12.5c0 .699-.551 1.25-1.25 1.25H5.75c-.699 0-1.25-.551-1.25-1.25V5.75c0-.699.551-1.25 1.25-1.25Zm2 2a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5ZM7 10a.5.5 0 0 0-.5.5V17a.5.5 0 0 0 .5.5h1.5a.5.5 0 0 0 .5-.5v-6.5a.5.5 0 0 0-.5-.5H7Zm3.5 0a.5.5 0 0 0-.5.5V17a.5.5 0 0 0 .5.5H12a.5.5 0 0 0 .5-.5v-3.75c0-.69.56-1.25 1.25-1.25s1.25.56 1.25 1.25V17a.5.5 0 0 0 .5.5H17a.5.5 0 0 0 .5-.5v-4a3 3 0 0 0-5-2.23V10.5a.5.5 0 0 0-.5-.5h-1.5Z" />
  </svg>
);
LinkedInIcon.propTypes = iconPropTypes;

export const XIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M6.25 3A3.25 3.25 0 0 0 3 6.25v11.5A3.25 3.25 0 0 0 6.25 21h11.5A3.25 3.25 0 0 0 21 17.75V6.25A3.25 3.25 0 0 0 17.75 3H6.25Zm0 1.5h11.5c.975 0 1.75.775 1.75 1.75v11.5c0 .975-.775 1.75-1.75 1.75H6.25c-.975 0-1.75-.775-1.75-1.75V6.25c0-.975.775-1.75 1.75-1.75Zm.664 2.5 3.868 5.528L6.911 17h1.022l3.301-3.824L13.91 17h3.219l-4.116-5.883L16.568 7h-1l-3.007 3.472L10.133 7H6.914Zm1.554.848h1.281l5.826 8.304h-1.281L8.468 7.848Z" />
  </svg>
);
XIcon.propTypes = iconPropTypes;

export const InstagramIcon = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 25 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M8.75 2.5A5.75 5.75 0 0 0 3 8.25v7.5A5.75 5.75 0 0 0 8.75 21.5h7.5A5.75 5.75 0 0 0 22 15.75v-7.5A5.75 5.75 0 0 0 16.25 2.5h-7.5Zm0 1.5h7.5A4.25 4.25 0 0 1 20.5 8.25v7.5A4.25 4.25 0 0 1 16.25 20h-7.5A4.25 4.25 0 0 1 4.5 15.75v-7.5A4.25 4.25 0 0 1 8.75 4Zm8.75 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm-5 1a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 1.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z" />
  </svg>
);
InstagramIcon.propTypes = iconPropTypes;

export const SocialIcon = ({ id, className = 'w-5 h-5' }) => {
  switch (id) {
    case 'github':
      return <GitHubIcon className={className} />;
    case 'linkedin':
      return <LinkedInIcon className={className} />;
    case 'x':
      return <XIcon className={className} />;
    case 'instagram':
      return <InstagramIcon className={className} />;
    default:
      return null;
  }
};

SocialIcon.propTypes = {
  id: PropTypes.string.isRequired,
  className: PropTypes.string,
};
