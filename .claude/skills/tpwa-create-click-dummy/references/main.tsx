import React from "react";
import {createRoot} from "react-dom/client";
import {ThemeProvider} from "@mui/material/styles";
import {Box, Container, CssBaseline, Typography} from "@mui/material";
import theme from "../../src/theme";
// Reuse real components and formulas where they take plain props, for example:
// import {AverageCostDisplay} from "../../src/components/tools/average-cost-calc/AverageCostDisplay";
// import {calculateAverageCost} from "../../src/utils/averageCostCalculations";

// Invented data only, never real positions or account sizes.

/** The screen under design. */
const Concept: React.FC = () => (
    <Container sx={{p: 3}}>
        <Typography variant="h4" gutterBottom>
            NAME
        </Typography>
        <Box my={3}>
            {/* Build the screen here. Colors from the theme, no hex values. */}
        </Box>
    </Container>
);

// Same wrapper as src/App.tsx, so the page looks like the app.
createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline/>
            <Box sx={{bgcolor: "background.default", minHeight: "100vh", minWidth: "100vw", margin: 0, p: 0}}>
                <Concept/>
            </Box>
        </ThemeProvider>
    </React.StrictMode>
);
