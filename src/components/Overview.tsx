import React from "react";
import {useNavigate} from "react-router-dom";
import {Box, Grid, Typography} from "@mui/material";
import {Tile} from "./Tile";
import {tools} from "./tools/toolRegistry";

const Overview: React.FC = () => {
    const navigate = useNavigate();

    return (
        <Box sx={{p: 3}}>
            <Typography variant="h4" gutterBottom>
                Trading Tools
            </Typography>
            <Grid container spacing={3} justifyContent="flex-start" marginY={3}>
                {tools.map((tool) => (
                    <Grid key={tool.slug} size={{xs: 6, md: 2}}>
                        <Tile name={tool.name} onClick={() => navigate(`/tool/${tool.slug}`)}/>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default Overview;
