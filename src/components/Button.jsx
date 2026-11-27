import PropTypes from 'prop-types';

const BaseButton = ({
  variantClass,
  href,
  target,
  rel,
  download,
  label,
  icon,
  className = '',
  type = 'button',
  onClick,
  disabled = false,
}) => {
  const classes = `btn ${variantClass} ${className}`.trim();

  if (href) {
    const resolvedRel =
      rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined);

    return (
      <a
        href={href}
        target={target}
        rel={resolvedRel}
        download={download}
        className={classes}
        onClick={onClick}
      >
        <span>{label}</span>
        {icon}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      <span>{label}</span>
      {icon}
    </button>
  );
};

BaseButton.propTypes = {
  variantClass: PropTypes.string.isRequired,
  href: PropTypes.string,
  target: PropTypes.string,
  rel: PropTypes.string,
  download: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
  label: PropTypes.string.isRequired,
  icon: PropTypes.node,
  className: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
};

export const ButtonPrimary = (props) => (
  <BaseButton variantClass="btn-primary" {...props} />
);

export const ButtonOutline = (props) => (
  <BaseButton variantClass="btn-outline" {...props} />
);

export const ButtonSecondary = (props) => (
  <BaseButton variantClass="btn-secondary" {...props} />
);
