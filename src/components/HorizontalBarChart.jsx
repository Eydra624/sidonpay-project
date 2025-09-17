import React from 'react'
import { Tooltip, Legend, XAxis, YAxis, CartesianGrid, BarChart, Bar } from "recharts";

const data = [
  { name: "Product Launched", value: 55},
  { name: "Ongoing Product", value: 30},
  { name: "Product Sold", value: 70},
]

const HorizontalBarChart = () => {
  return (
    <div>
      <BarChart 
      width={500}
      height={300}
      data={data}
      layout='vertical'
      margin={{ top: 20, right: 30, left: 100, bottom: 20 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type='number'/>
        <YAxis dataKey= "name"  type='category'/>
        <Tooltip />
        <Legend />
        <Bar dataKey="value" fill='#4CAF50' barSize={30}/>
      </BarChart>
    </div>
  )
}

export default HorizontalBarChart
