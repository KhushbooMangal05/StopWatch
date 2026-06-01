import { useState, useEffect, useRef } from 'react'
export default function StopWatch() {
    const [hours, setHours] = useState<number>(0)
    const [minutes, setMinutes] = useState<number>(0);
    const [second, setSeconds] = useState<number>(0);
    const [isRunning, setRunning] = useState<boolean>(false);
  const id = useRef<NodeJS.Timeout | null>(null);
    useEffect(() => {
        if (isRunning) {
            id.current = setInterval(() => {
                //setRunning(true);
                setSeconds((prev) => {
                    if (prev == 59) {
                        setMinutes((m) => {
                            if (m == 59) {
                                setHours((h) => h + 1);
                                return 0;
                            }
                            return m + 1;
                        })
                        return 0;
                    }
                    return prev + 1;
                })
                return () => {
                    if (id.current) {
                        clearInterval(id.current);
                        id.current = null;
                    }
                }

            }, 1000);
        }
    }, [isRunning]);

    const start = () => setRunning(true);

    const stop = () => {
        setRunning(false);
        if (id.current) {
            clearInterval(id.current);
            id.current = null;
        }
    }; const reset = () => {
        setRunning(false);
        if (id.current) {
            clearInterval(id.current);
            id.current = null;
        }
        setHours(0);
        setMinutes(0);
        setSeconds(0);
    };

    return (
        <>
            <div style={{ textAlign: "center" }}>
                <h1>
                    {String(hours).padStart(2, "0")}:
                    {String(minutes).padStart(2, "0")}:
                    {String(second).padStart(2, "0")}
                </h1>

                <button onClick={start}>Start</button>
                <button onClick={stop}>Stop</button>
                <button onClick={reset}>Reset</button>
            </div>
        </>
    )
}