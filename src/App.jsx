import React from 'react';
import './App.css';


function App() {

    const [switchLight, setSwitchLight] = React.useState (true);
    console.log(switchLight)

    return (
        <main className={switchLight === true ? "on" : "off"}>
            <section>
                <div className="dot"></div>
                <button type="button" onClick={() => setSwitchLight(!switchLight)}>
                    {switchLight === false ? 'Turn on' : 'Turn off'}</button>
            </section>
        </main>
    );
}

export default App;
