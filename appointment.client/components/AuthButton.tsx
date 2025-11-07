import * as React from 'react';
import './Button.css';

const AuthButton = ({ children, onClick, variant = 'primary', disabled = false }) => {
    const buttonClassName = `button ${variant}`;

    return (
        <button className={buttonClassName} onClick={onClick} disabled={disabled}>
            {children}
            <p className="Register"></p>
        </button>
    );
};

export default AuthButton;