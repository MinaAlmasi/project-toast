import React from 'react';

function useEscapeKey(callback) {
    // disable all  toast with esc
    React.useEffect(() => {
        // effect logic 
        function handleKeyDown(event) {
        if (event.code == "Escape") {
            callback(event);}
        };
    
    
        window.addEventListener("keydown", handleKeyDown);
        // cleanup 
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [callback]);   
}

export default useEscapeKey