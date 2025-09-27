// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { getUserCount, getTotalDonation, getAnalytics } from "../api/apiServices";

// export default function OverviewPage() {
//   const [count, setCount] = useState(null);
//   const [donation, setDonation] = useState(null);
//   const [analytics, setAnalytics] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const [c, d, a] = await Promise.all([getUserCount(), getTotalDonation(), getAnalytics()]);
//         setCount(c?.count ?? 0);
//         setDonation(d ?? 0);
//         setAnalytics(a ?? {});
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   return (
//     <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
//       <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <div className="grid grid-cols-3 gap-6">
//           <div className="p-4 rounded-lg bg-white shadow">
//             <p className="text-sm text-gray-500">Total Users</p>
//             <p className="text-3xl font-bold">{count}</p>
//           </div>

//           <div className="p-4 rounded-lg bg-white shadow">
//             <p className="text-sm text-gray-500">Total Donations</p>
//             <p className="text-3xl font-bold">{donation?.total ?? donation ?? 0}</p>
//           </div>

//           <div className="p-4 rounded-lg bg-white shadow">
//             <p className="text-sm text-gray-500">Campaigns</p>
//             <p className="text-3xl font-bold">{analytics?.campaignsCount ?? "-"}</p>
//           </div>
//         </div>
//       )}

//       {/* Add small analytics cards or charts here using analytics object */}
//     </motion.div>
//   );
// }





// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { getUserCount, getTotalDonation, getAnalytics } from "../api/apiServices";
// import { FaUsers, FaDonate, FaBullhorn, FaArrowUp, FaArrowDown } from "react-icons/fa";
// import { Line, Pie } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   LineElement,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   ArcElement,
//   Tooltip,
//   Legend,
// } from "chart.js";

// ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, ArcElement, Tooltip, Legend);

// export default function OverviewPage() {
//   const [count, setCount] = useState(null);
//   const [donation, setDonation] = useState(null);
//   const [analytics, setAnalytics] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const [c, d, a] = await Promise.all([
//           getUserCount(),
//           getTotalDonation(),
//           getAnalytics(),
//         ]);
//         setCount(c?.count ?? 0);
//         setDonation(d ?? 0);
//         setAnalytics(a ?? {});
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: 20 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.5 }}
//       className="p-6"
//     >
//       <h2 className="text-3xl font-bold mb-6 text-black"> Dashboard Overview</h2>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <>
//           {/* Stats Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//             <div className="p-5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <p className="text-sm opacity-80">Total Users</p>
//                   <p className="text-3xl font-bold">{count}</p>
//                 </div>
//                 <FaUsers size={36} />
//               </div>
//               <p className="mt-2 text-green-300 flex items-center gap-1 text-sm">
//                 <FaArrowUp /> +12% this month
//               </p>
//             </div>

//             <div className="p-5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <p className="text-sm opacity-80">Total Donations</p>
//                   <p className="text-3xl font-bold">${donation?.total ?? donation ?? 0}</p>
//                 </div>
//                 <FaDonate size={36} />
//               </div>
//               <p className="mt-2 text-red-300 flex items-center gap-1 text-sm">
//                 <FaArrowDown /> -5% this week
//               </p>
//             </div>

//             <div className="p-5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <p className="text-sm opacity-80">Active Campaigns</p>
//                   <p className="text-3xl font-bold">{analytics?.campaignsCount ?? "-"}</p>
//                 </div>
//                 <FaBullhorn size={36} />
//               </div>
//               <p className="mt-2 text-green-300 flex items-center gap-1 text-sm">
//                 <FaArrowUp /> +3 new this week
//               </p>
//             </div>
//           </div>

//           {/* Charts Section */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             {/* Donations Growth Chart */}
//             <div className="bg-white p-6 rounded-xl shadow">
//               <h3 className="text-lg font-semibold mb-4">Donation Growth</h3>
//               <Line
//                 data={{
//                   labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
//                   datasets: [
//                     {
//                       label: "Donations ($)",
//                       data: [1200, 1900, 3000, 2500, 4000, 4700],
//                       borderColor: "#10b981",
//                       backgroundColor: "rgba(16, 185, 129, 0.2)",
//                       tension: 0.4,
//                       fill: true,
//                     },
//                   ],
//                 }}
//               />
//             </div>

//             {/* Campaigns Breakdown */}
//             <div className="bg-white p-6 rounded-xl shadow">
//               <h3 className="text-lg font-semibold mb-4">Campaigns Status</h3>
//               <Pie
//                 data={{
//                   labels: ["Active", "Completed", "Upcoming"],
//                   datasets: [
//                     {
//                       data: [analytics?.active ?? 0, analytics?.completed ?? 0, analytics?.upcoming ?? 0],
//                       backgroundColor: ["#3b82f6", "#10b981", "#f59e0b"],
//                       borderWidth: 1,
//                     },
//                   ],
//                 }}
//               />
//             </div>
//           </div>

//           {/* Recent Activity */}
//           <div className="bg-white p-6 rounded-xl shadow mt-8">
//             <h3 className="text-lg text-black font-semibold mb-4">Recent Donations</h3>
//             <ul className="space-y-3">
//               {(analytics?.recentDonations ?? [
//                 { name: "John Doe", amount: 120, date: "2025-09-21" },
//                 { name: "Jane Smith", amount: 250, date: "2025-09-20" },
//               ]).map((donation, i) => (
//                 <li key={i} className="flex justify-between items-center border-b pb-2">
//                   <span className="font-medium text-gray-600">{donation.name}</span>
//                   <span className="text-green-600 font-semibold">${donation.amount}</span>
//                   <span className="text-gray-500 text-sm">{donation.date}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </>
//       )}
//     </motion.div>
//   );
// }




// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { getUserCount, getTotalDonation, getAnalytics } from "../api/apiServices";
// import { FaUsers, FaDonate, FaBullhorn, FaArrowUp, FaArrowDown } from "react-icons/fa";
// import { Line, Pie } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   LineElement,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   ArcElement,
//   Tooltip,
//   Legend,
// } from "chart.js";

// ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, ArcElement, Tooltip, Legend);

// export default function OverviewPage() {
//   const [count, setCount] = useState(null);
//   const [donation, setDonation] = useState(null);
//   const [analytics, setAnalytics] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     (async () => {
//       try {
//         const [c, d, a] = await Promise.all([
//           getUserCount(),
//           getTotalDonation(),
//           getAnalytics(),
//         ]);
//         setCount(c?.count ?? 0);
//         setDonation(d ?? 0);
//         setAnalytics(a ?? {});
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: 20 }}
//       animate={{ opacity: 1, x: 0 }}
//       transition={{ duration: 0.5 }}
//       className="p-6"
//     >
//       <h2 className="text-3xl font-bold mb-6 text-black">Dashboard Overview</h2>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <>
//           {/* Stats Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//             <div className="p-5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <p className="text-sm opacity-80">Total Users</p>
//                   <p className="text-3xl font-bold">{count}</p>
//                 </div>
//                 <FaUsers size={36} />
//               </div>
//               <p className="mt-2 text-green-300 flex items-center gap-1 text-sm">
//                 <FaArrowUp /> +12% this month
//               </p>
//             </div>

//             <div className="p-5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <p className="text-sm opacity-80">Total Donations</p>
//                   <p className="text-3xl font-bold">${donation?.total ?? donation ?? 0}</p>
//                 </div>
//                 <FaDonate size={36} />
//               </div>
//               <p className="mt-2 text-red-300 flex items-center gap-1 text-sm">
//                 <FaArrowDown /> -5% this week
//               </p>
//             </div>

//             <div className="p-5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <p className="text-sm opacity-80">Active Campaigns</p>
//                   <p className="text-3xl font-bold">{analytics?.campaignsCount ?? "-"}</p>
//                 </div>
//                 <FaBullhorn size={36} />
//               </div>
//               <p className="mt-2 text-green-300 flex items-center gap-1 text-sm">
//                 <FaArrowUp /> +3 new this week
//               </p>
//             </div>
//           </div>

//           {/* Campaigns Status above Donation Chart */}
//           {/* <div className="flex">
//             <h3 className="text-lg font-semibold mb-4">Campaigns Status</h3>
//             <div className="max-w-sm  mx-auto">
//               <Pie
//                 data={{
//                   labels: ["Active", "Completed", "Upcoming"],
//                   datasets: [
//                     {
//                       data: [
//                         analytics?.active ?? 0,
//                         analytics?.completed ?? 0,
//                         analytics?.upcoming ?? 0,
//                       ],
//                       backgroundColor: ["#3b82f6", "#10b981", "#f59e0b"],
//                       borderWidth: 2,
//                     },
//                   ],
//                 }}
//               />
//             </div>
//           </div> */}

//           {/* Donation Growth Full Width */}
//           <h3 className="text-lg mt-10 font-semibold mb-4 text-black">Donation Growth</h3>
//           <div className="bg-gradient-to-r from-orange-500 via-orange-700 to-orange-900 p-6 rounded-xl shadow">
            
//             <Line
//               data={{
//                 labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
//                 datasets: [
//                   {
//                     label: "Donations ($)",
//                     data: [1200, 1900, 3000, 2500, 4000, 4700],
//                     borderColor: "#fff",
//                     backgroundColor: "rgba(255,255,255,0.3)",
//                     tension: 0.4,
//                     fill: true,
//                   },
//                 ],
//               }}
//               options={{
//                 plugins: {
//                   legend: { labels: { color: "#fff" } },
//                 },
//                 scales: {
//                   x: { ticks: { color: "#fff" } },
//                   y: { ticks: { color: "#fff" } },
//                 },
//               }}
//             />
//           </div>

//           {/* Recent Activity */}
//           <div className="bg-white p-6 rounded-xl shadow mt-8">
//             <h3 className="text-lg text-black font-semibold mb-4">Recent Donations</h3>
//             <ul className="space-y-3">
//               {(analytics?.recentDonations ?? [
//                 { name: "John Doe", amount: 120, date: "2025-09-21" },
//                 { name: "Jane Smith", amount: 250, date: "2025-09-20" },
//                 { name: "Jane Smith", amount: 250, date: "2025-09-20" },
//                 { name: "Jane Smith", amount: 250, date: "2025-09-20" },
//                 { name: "Jane Smith", amount: 250, date: "2025-09-20" },
//                 { name: "Jane Smith", amount: 250, date: "2025-09-20" },
//                 { name: "Jane Smith", amount: 250, date: "2025-09-20" },
//                 { name: "Jane Smith", amount: 250, date: "2025-09-20" },
//               ]).map((donation, i) => (
//                 <li key={i} className="flex justify-between items-center border-b pb-2">
//                   <span className="font-medium text-gray-600">{donation.name}</span>
//                   <span className="text-green-600 font-semibold">${donation.amount}</span>
//                   <span className="text-gray-500 text-sm">{donation.date}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </>
//       )}
//     </motion.div>
//   );
// }








import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getUserCount, getTotalDonation, getAnalytics } from "../api/apiServices";
import { FaUsers, FaDonate, FaBullhorn, FaArrowUp, FaArrowDown } from "react-icons/fa";
import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, ArcElement, Tooltip, Legend);

export default function OverviewPage() {
  const [count, setCount] = useState(null);
  const [donation, setDonation] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [c, d, a] = await Promise.all([
          getUserCount(),
          getTotalDonation(),
          getAnalytics(),
        ]);
        setCount(c?.count ?? 0);
        setDonation(d ?? 0);
        setAnalytics(a ?? {});
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 space-y-8"
    >
      {/* Hero Section */}
      <div className="border text-black rounded-xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Welcome back, Admin 🎉</h1>
        <p className="opacity-90 mt-2">
          Here’s a quick glance at how your platform is performing today.
        </p>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Users */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm opacity-80">Total Users</p>
                  <p className="text-3xl font-bold">{count}</p>
                </div>
                <FaUsers size={36} />
              </div>
              <p className="mt-3 text-green-300 flex items-center gap-1 text-sm">
                <FaArrowUp /> +12% this month
              </p>
            </motion.div>

            {/* Donations */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm opacity-80">Total Donations</p>
                  <p className="text-3xl font-bold">
                    ${donation?.total ?? donation ?? 0}
                  </p>
                </div>
                <FaDonate size={36} />
              </div>
              <p className="mt-3 text-red-300 flex items-center gap-1 text-sm">
                <FaArrowDown /> -5% this week
              </p>
            </motion.div>

            {/* Campaigns */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm opacity-80">Active Campaigns</p>
                  <p className="text-3xl font-bold">
                    {analytics?.campaignsCount ?? "-"}
                  </p>
                </div>
                <FaBullhorn size={36} />
              </div>
              <p className="mt-3 text-green-300 flex items-center gap-1 text-sm">
                <FaArrowUp /> +3 new this week
              </p>
            </motion.div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Donation Growth */}
            <div className="bg-white p-6 rounded-xl ">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">
                Donation Growth
              </h3>
              <Line
                data={{
                  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
                  datasets: [
                    {
                      label: "Donations ($)",
                      data: [1200, 1900, 3000, 2500, 4000, 4700],
                      borderColor: "#f97316",
                      backgroundColor: "rgba(249,115,22,0.3)",
                      tension: 0.4,
                      fill: true,
                      pointBackgroundColor: "#f97316",
                    },
                  ],
                }}
                options={{
                  plugins: {
                    legend: { labels: { color: "#374151" } },
                  },
                  scales: {
                    x: { ticks: { color: "#374151" } },
                    y: { ticks: { color: "#374151" } },
                  },
                }}
              />
            </div>

            {/* Campaigns Status */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">
                Campaigns Status
              </h3>
              <Pie
                data={{
                  labels: ["Active", "Completed", "Upcoming"],
                  datasets: [
                    {
                      data: [
                        analytics?.active ?? 5,
                        analytics?.completed ?? 8,
                        analytics?.upcoming ?? 3,
                      ],
                      backgroundColor: ["#3b82f6", "#10b981", "#f59e0b"],
                      borderWidth: 2,
                    },
                  ],
                }}
                options={{
                  plugins: {
                    legend: { labels: { color: "#374151" } },
                  },
                }}
              />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
            <h3 className="text-lg text-gray-700 font-semibold mb-4">
              Recent Donations
            </h3>
            <ul className="divide-y">
              {(analytics?.recentDonations ?? [
                { name: "John Doe", amount: 120, date: "2025-09-21" },
                { name: "Jane Smith", amount: 250, date: "2025-09-20" },
                { name: "Alex Kim", amount: 180, date: "2025-09-18" },
              ]).map((donation, i) => (
                <li
                  key={i}
                  className="flex justify-between items-center py-3"
                >
                  <span className="font-medium text-gray-600">
                    {donation.name}
                  </span>
                  <span className="text-green-600 font-semibold">
                    ${donation.amount}
                  </span>
                  <span className="text-gray-500 text-sm">{donation.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </motion.div>
  );
}
