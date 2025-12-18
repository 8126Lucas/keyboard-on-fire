import React, {useEffect, useState} from 'react';
import './App.css';
import {fetchRandomWords} from "./fetchRandomWords";

function App() {
    const [random_words, setRandomWords] = useState<string[]>([]);
    const [start_time, setStartTime] = useState(0);
    const [typing_result, setTypingResult] = useState(0);
    const [overlay_visible, setOverlayVisible] = useState(false);

    useEffect(() => {
        async function fetchWords() {
            try {
                const response = await fetchRandomWords();
                setRandomWords(response);
            } catch (error) {
                console.log(error);
            }
        }
        fetchWords();
    }, []);

    const parseRandomWords = (words: string[]) => {
        return words.join(' ');
    }

    const textAnalysis = (text: string, words: string, number_of_words: number) => {
        let current_time = start_time;
        if(text.length === 1 && start_time === 0) {
            current_time = Date.now();
            setStartTime(current_time);
        }
        if(text === words) {
            let end_time = Date.now();
            setTypingResult(+(number_of_words/((end_time - start_time)/60000)).toFixed(2));
            setTimeout(() => setOverlayVisible(true), 500);

        }
    }

    return (
        <div className="App">
            {overlay_visible && (
                <div className="Overlay">
                    <h1>Typing Result: {typing_result} WPM!</h1>
                    <button onClick={() => {
                        setOverlayVisible(false);
                        window.location.reload();
                    }}>Refresh</button>
                </div>
            )}
            <div className="Container">
                <div className="RandomWords">{parseRandomWords(random_words)}</div>
                <input className="TextInput"
                       type="text"
                       autoComplete="off"
                       autoCorrect="off"
                       spellCheck="false"
                       onChange={event => {
                    let text = event.target.value;
                    textAnalysis(text, parseRandomWords(random_words), random_words.length);
                }}/>
            </div>
        </div>
    );
}

export default App;
