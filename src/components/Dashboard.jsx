import { ChatBubbleOvalLeftIcon, DocumentDuplicateIcon, ExclamationTriangleIcon } from "@heroicons/react/16/solid";
import { BeakerIcon, HomeIcon, CogIcon, BellIcon, PaperClipIcon, CalendarIcon } from "@heroicons/react/16/solid"
import { PieChart, Pie, Cell, Tooltip, Legend, LineChart, Line, XAxis, YAxis, CartesianGrid, BarChart, Bar } from "recharts";
import HorizontalBarChart from "./HorizontalBarChart";
import { useNavigate } from "react-router-dom";

// function to generate 6 random product ID
const generateProductId = () => {
const chars = "ABCDEFGIJKLNOPQRSTUVXYZ0123456789"
let id = "ID-";
for (let i = 0; i < 6; i++) {
const randomIndex = 
Math.floor(Math.random() * chars.length); 
id += chars[randomIndex];
}
return id;
};

const pieData = [
  { name: "Completed", value: 84 },
  { name: "Pending", value: 11 },
  { name: "Failed", value: 5},
];

const COLORS = ["#4CAF50", "#FFC107", "#F44336"];

const lineData = [
  { name: "Jan", users: 400 },
  { name: "Feb", users: 600 },
  { name: "Mar", users: 800 },
  { name: "Apr", users: 700 },
  { name: "May", users: 900 },
  { name: "June", users: 900 },
  { name: "July", users: 500 },
];


const Dashboard = () => {
const navigate = useNavigate();

  return (
    <div className='dashboard'>
        <div className='left'>       
          <div className="logo">
          <HomeIcon width={25} />
          <h2>SidonPay</h2>
          </div>
         
          <div className="side-list">
             <h3>Menu</h3>
            <div><PaperClipIcon width={15}/><a href="">Overview</a></div>
            <div><CalendarIcon width={15} /><a href="">Statistics</a></div>
            <div><DocumentDuplicateIcon width={15} /><a href="">Transactions</a></div>
            <div><ChatBubbleOvalLeftIcon width={15} /><a href="">Customers</a></div>
            <div><CalendarIcon width={15} /><a href="">Products</a></div>
            <div><ExclamationTriangleIcon width={15} /><a href="">Notifications</a></div>
          </div>
          <div className="down-list">
            <h3>General</h3>
            <div><CogIcon width={15} style={{color: "rgb(77, 112, 53)"}}/><a href="">Settings</a></div>
            <div><BellIcon width={15} style={{color: "rgb(77, 112, 53)"}}/><a href="">Profile</a></div>
          </div>
        </div>

        <div className='center'>
          <h4 className="head">Sales Admin</h4> 
          <div className="sub-head">
            <div className="sub">
            <h4>Dashboard</h4>
            <a onClick={() => navigate("/import")}>Import Data</a>
            </div>
            <p>Manage sales with precaution</p>
        <div className="three">
            <div className="update">
              <h6>Update</h6>
              <h5>Feb 12th 2025</h5>
              <h3>Sales Revenue increased <br />40% in 1 week</h3> 
              <a href="#">See Statistics</a>
            </div>

            <div>
              <h6>Net income</h6>
              <h2>&#8358;98,000.00</h2>
              <h6 className="digit"><span style={{color: "rgb(77, 112, 53)"}}>+23%</span> from last month</h6>
            </div>

            <div>
              <h6>Total Return</h6>
              <h2>&#8358;35,000.00</h2>
              <h6 className="digit"><span style={{color: "red"}}>-13%</span>from last month</h6>
            </div>
        </div>

        <div className="trans-chart">
        <div className="transact">
          <h4>Transaction</h4>
          <div className="transact-box">
           <div className="box">
            <div className="first-box">            
              <BeakerIcon width={15} style={{color: "rgb(77, 112, 53)"}} />
            <div>
            <h5>Starbucks</h5>
            <h6>11th Sept 2025</h6>
            </div>
            </div>
           <div>
            <h6>Completed</h6>
            <h6>{generateProductId()}</h6>
            </div>
           </div>
            <div className="box">
            <div className="first-box">            
              <BeakerIcon width={15} style={{color: "rgb(77, 112, 53)"}}/>
            <div>
            <h5>Playstation</h5>
            <h6>11th Sept 2025</h6>
            </div>
            </div>
           <div>
            <h6 id="error">Pending</h6>
            <h6>{generateProductId()}</h6>
            </div>
           </div>
            <div className="box">
            <div className="first-box">            
              <BeakerIcon width={15} style={{color: "rgb(77, 112, 53)"}} />
            <div>
            <h5>Hoodie</h5>
            <h6>11th Sept 2025</h6>
            </div>
            </div>
           <div>
            <h6>Completed</h6>
            <h6>{generateProductId()}</h6>
            </div>
           </div>
            <div className="box">
            <div className="first-box">            
              <BeakerIcon width={15} style={{color: "rgb(77, 112, 53)"}} />
            <div>
            <h5>Iphone 15</h5>
            <h6>11th Sept 2025</h6>
            </div>
            </div>
           <div>
            <h6>Completed</h6>
            <h6>{generateProductId()}</h6>
            </div>
           </div>
            <div className="box">
            <div className="first-box">            
              <BeakerIcon width={15} style={{color: "rgb(77, 112, 53)"}}/>
            <div>
            <h5>Premium T-shirt</h5>
            <h6>11th Sept 2025</h6>
            </div>
            </div>
           <div>
            <h6>Completed</h6>
            <h6>{generateProductId()}</h6>
            </div>
           </div>
          <div className="box">
            <div className="first-box">            
              <BeakerIcon width={15} style={{color: "rgb(77, 112, 53)"}}/>
            <div>
            <h5>Lotse</h5>
            <h6>11th Sept 2025</h6>
            </div>
            </div>
           <div>
            <h6>Completed</h6>
            <h6>{generateProductId()}</h6>
            </div>
           </div>
            <div className="box">
            <div className="first-box">            
              <BeakerIcon width={15} style={{color: "rgb(77, 112, 53)"}}/>
            <div>
            <h5>Starbucks</h5>
            <h6>11th Sept 2025</h6>
            </div>
            </div>
           <div>
            <h6>Completed</h6>
            <h6>{generateProductId()}</h6>
            </div>
           </div> 
                        
          </div>
          </div>
          <div className="chart">
            {/* Pie/Donut Chart */}
          <div className="bg-white rounded-2xl shadow-md p-4 flex justify-center items-center">
           <PieChart width={300} height={300}>
             <Pie
               data={pieData}
               cx="50%"
               cy="50%"
               innerRadius={60}
               outerRadius={100}
               dataKey="value"
               label
             >
               {pieData.map((entry, index) => (
                 <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
               ))}
              </Pie>
              <Tooltip />
              <Legend />
              </PieChart>
          </div>
          </div>
          </div> 
        </div>
         </div>

         <div className='right'>
          {/* Line Chart */}
         <div className="bg-white rounded-2xl shadow-md p-4 flex justify-center items-center">
           <LineChart width={400} height={300} data={lineData}>
             <CartesianGrid strokeDasharray="3 3" />
             <XAxis dataKey="name" />
            <YAxis />
             <Tooltip />
            <Legend />
             <Line type="monotone" dataKey="users" stroke="rgba(150, 142, 142, 1)" strokeWidth={2} />
           </LineChart>
         </div>
          {/* Stat Cards */}
          <div className="stat">
         <div>
           <h4>Users</h4>
           <p>1,245</p>
         </div>
         <div>
           <h4>Revenue</h4>
           <p>&#8358;1,800,450</p>
         </div>
         <div>
           <h4>Growth</h4>
           <p>+12%</p>
         </div>
         </div>
          {/* sales report */}
          <div className="sales-report">
            <h4>Sales Report</h4>
            <div>
            <HorizontalBarChart />
            </div>
          </div>
        </div>
   
    </div> 
  )
}

export default Dashboard


