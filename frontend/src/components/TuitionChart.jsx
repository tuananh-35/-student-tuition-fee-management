import {

  BarChart,

  Bar,

  XAxis,

  YAxis,

  CartesianGrid,

  Tooltip,

  ResponsiveContainer

} from "recharts";

export default function TuitionChart({

  data

}) {

  return (

    <div className="bg-white p-5 rounded-2xl shadow mt-5">

      <h2 className="text-2xl font-bold mb-5">

        Tuition Chart

      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="total" />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}