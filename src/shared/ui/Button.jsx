import React from 'react';

export default function Button({ variant = 'danger', children, ...rest }) {
  return <button className={`btn btn-${variant}`} {...rest}>{children}</button>;
}
