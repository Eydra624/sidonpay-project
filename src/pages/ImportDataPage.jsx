import { useNavigate } from "react-router-dom";
import "./../App.css"

const ImportDataPage = () => {
 const navigate = useNavigate();
 
  return (
    <div className="import">
      <h2 className="">Import Sales Data</h2>
      <p className="">Upload your sales records in CSV or Excel format.</p>

      {/* File upload input */}
      <input type="file" accept=".csv, .xlsx" className="mb-4" />

      {/* Example instructions */}
      <div className="">
        <div className="">
          <p>File must be in <strong>CSV</strong> or <strong>.xlsx</strong> format.</p>
          <form action="">
          <label htmlFor="">Date</label>
          <input type="date" />  <br />
          <label htmlFor="">Product ID</label>
          <input type="number" /> <br />
          <label htmlFor="">Quantity</label>
          <input type="number" /> <br />
          <label htmlFor="">Total</label>
          <input type="number" />
           {/* Action buttons */}
      <div className="mt-4 flex gap-3">
        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Upload
        </button>
       <button onClick={() => navigate("/")}>Back to Dashboard</button>
      </div>
          </form>
          </div>
          </div>
      

     
    </div>
  );
}

export default ImportDataPage