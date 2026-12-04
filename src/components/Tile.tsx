import { Paper, Typography } from "@mui/material";

export const Tile: React.FC<{
  name: string;
  onClick: () => void;
}> = ({ name, onClick }) => (
  <Paper
    elevation={4}
    sx={{
      aspectRatio: "1/1",
      p: 4,
      textAlign: "center",
      borderRadius: 3,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      bgcolor: "secondary.main",
      color: "text.primary",
      "&:hover": { bgcolor: "#444" },
    }}
    onClick={onClick}
  >
    <Typography variant="h6">{name}</Typography>
  </Paper>
);
