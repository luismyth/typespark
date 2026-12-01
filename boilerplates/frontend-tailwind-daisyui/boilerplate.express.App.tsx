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
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="card bg-base-200 shadow-xl w-full max-w-md">
        <div className="card-body gap-4">
          <h1 className="card-title text-2xl">Frontend + server</h1>

          <button className="btn btn-neutral" onClick={callGet}>
            Call the GET endpoint
          </button>
          {getResponse && <p>Server says: {getResponse}</p>}

          <form onSubmit={callPost} className="flex flex-col gap-2">
            <label htmlFor="message">Enter text here:</label>
            <input
              id="message"
              type="text"
              className="input w-full"
              value={submittedValue}
              onChange={(e) => setSubmittedValue(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Call the POST endpoint
            </button>
          </form>

          {error && (
            <div role="alert" className="alert alert-error">
              {error}
            </div>
          )}

          {valuesFromServer.length > 0 && (
            <ul className="list bg-base-100 rounded-box">
              {valuesFromServer.map((value, index) => (
                <li key={index} className="list-row">
                  {value}
                </li>
              ))}
            </ul>
          )}

          <p className="text-base-content/60 text-sm">
            Edit <code className="kbd kbd-sm">frontend/src/App.tsx</code> or{" "}
            <code className="kbd kbd-sm">server/server.ts</code> to make it yours
          </p>
        </div>
      </div>
    </main>
  );
}

export default App;
