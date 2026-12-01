import { useState, type FormEvent } from "react";

export const PORT = 4101; // change this to an import before doing anything serious

const serverPath = `http://localhost:${PORT}`;

const getData = async (): Promise<string> => {
  const response = await fetch(`${serverPath}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const json = await response.json();
  console.log("The server response was:", json.message);
  return json.message;
};

const postData = async (message: string): Promise<string[]> => {
  const response = await fetch(`${serverPath}/newmessage`, {
    method: "POST",
    body: JSON.stringify({ message }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const json = await response.json();
  if (!response.ok) throw new Error(json.error);
  console.log("The server response was:", json.messages);
  return json.messages;
};

function App() {
  const [getResponse, setGetResponse] = useState("");
  const [submittedValue, setSubmittedValue] = useState("");
  const [valuesFromServer, setValuesFromServer] = useState<string[]>([]);
  const [error, setError] = useState("");

  const callGet = async () => {
    setError("");
    try {
      setGetResponse(await getData());
    } catch {
      setError(`Couldn't reach the server at ${serverPath}. Is it running?`);
    }
  };

  const callPost = async (event: FormEvent) => {
    event.preventDefault();
    if (!submittedValue.trim()) return;
    setError("");
    try {
      setValuesFromServer(await postData(submittedValue));
      setSubmittedValue("");
    } catch {
      setError(`Couldn't reach the server at ${serverPath}. Is it running?`);
    }
  };

  return (
    <main style={{ maxWidth: "24rem", margin: "4rem auto", padding: "0 1rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
      <h1>Frontend + server</h1>

      <button onClick={callGet}>Call the GET endpoint</button>
      {getResponse && <p>Server says: {getResponse}</p>}

      <form onSubmit={callPost} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <label htmlFor="message">Enter text here:</label>
        <input
          id="message"
          type="text"
          value={submittedValue}
          onChange={(e) => setSubmittedValue(e.target.value)}
        />
        <button type="submit">Call the POST endpoint</button>
      </form>

      {error && <p role="alert">{error}</p>}

      <ul>
        {valuesFromServer.map((value, index) => (
          <li key={index}>{value}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;
