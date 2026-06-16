


export default function Square({content,onClick}) {
    return (
        <div className="square" onClick={onClick}>
            {content === 'X' && (
                <svg viewBox="0 0 24 24" className="icon-x" width="70%" height="70%">
                    <line x1="18" y1="6" x2="6" y2="18" stroke="#ff4a4a" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="6" y1="6" x2="18" y2="18" stroke="#ff4a4a" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
            )}
            {content === 'O' && (
                <svg viewBox="0 0 24 24" className="icon-o" width="70%" height="70%">
                    <circle cx="12" cy="12" r="9" fill="none" stroke="#4a90e2" strokeWidth="2.5" />
                </svg>
            )}
        </div>
    );
}