import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
} from "@mui/material";

import {
  CurrencyRupee,
  ShoppingCart,
  Inventory2,
  Group,
} from "@mui/icons-material";

const cardsConfig = [
  {
    title: "Total Revenue",
    icon: <CurrencyRupee />,
    color: "#ec4899",
    key: "revenue",
  },
  {
    title: "Total Orders",
    icon: <ShoppingCart />,
    color: "#6366f1",
    key: "orders",
  },
  {
    title: "Products",
    icon: <Inventory2 />,
    color: "#22c55e",
    key: "products",
  },
  {
    title: "Users",
    icon: <Group />,
    color: "#f97316",
    key: "users",
  },
];

function RevenueCards({ stats }) {
  return (
    <Grid container spacing={3}>
      {cardsConfig.map((card) => (
        <Grid item xs={12} sm={6} lg={3} key={card.key}>
          <Card
            elevation={3}
            sx={{
              borderRadius: 3,
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: 6,
              },
            }}
          >
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {card.title}
                  </Typography>

                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    mt={0.5}
                  >
                    {stats?.[card.key] ?? 0}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    backgroundColor: `${card.color}20`,
                    color: card.color,
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {card.icon}
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default RevenueCards;
