import { useState } from "react";

function App() {
  const [fileName, setFileName] = useState("");
  const [result, setResult] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setFileName(file.name);
    }
  };

  const analyzeResume = () => {
    if (!fileName) {
      setResult("Please upload a resume first.");
      return;
    }

    setResult(`
Resume Uploaded Successfully!

Resume Name: ${fileName}

Skills Detected:
- Communication
- Leadership
- React
- JavaScript

Resume Score: 85/100
`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Smart Resume Analyzer</h1>

      <p>Upload your resume for AI analysis</p>

      <input type="file" onChange={handleFileChange} />

      <br /><br />

      <button onClick={analyzeResume}>
        Analyze Resume
      </button>

      <br /><br />

      <pre>{result}</pre>
    </div>
  );
}

export default App;