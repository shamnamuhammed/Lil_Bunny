import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
} from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

/* ---------------- MOCK DATA (replace with API later) ---------------- */

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18500 },
  { month: "Mar", revenue: 14200 },
  { month: "Apr", revenue: 22000 },
  { month: "May", revenue: 19500 },
  { month: "Jun", revenue: 26000 },
];

const orderData = [
  { name: "Mon", orders: 24 },
  { name: "Tue", orders: 38 },
  { name: "Wed", orders: 30 },
  { name: "Thu", orders: 45 },
  { name: "Fri", orders: 52 },
  { name: "Sat", orders: 60 },
  { name: "Sun", orders: 48 },
];

/* ------------------------------------------------------------------- */

function Charts() {
  return (
    <Grid container spacing={3}>
      {/* ---------------- Revenue Line Chart ---------------- */}
      <Grid item xs={12} lg={8}>
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Monthly Revenue (₹)
            </Typography>

            <Box height={320}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#ec4899"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* ---------------- Orders Bar Chart ---------------- */}
      <Grid item xs={12} lg={4}>
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Weekly Orders
            </Typography>

            <Box height={320}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={orderData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="orders"
                    fill="#6366f1"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default Charts;
