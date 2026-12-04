import React from "react";
import {Link, Navigate, useParams} from "react-router-dom";
import {Box, Button, Container, Typography} from "@mui/material";
import {ArrowBackIosNew} from "@mui/icons-material";
import {findToolByLegacyId, findToolBySlug} from "./toolRegistry";

const ToolPage: React.FC = () => {
    const {toolId} = useParams<{ toolId: string }>();

    // Old links used numeric ids (/tool/1..3): forward them to the slug URL.
    const legacyTool = findToolByLegacyId(toolId);
    if (legacyTool) {
        return <Navigate to={`/tool/${legacyTool.slug}`} replace/>;
    }

    const tool = findToolBySlug(toolId);
    const ToolComponent = tool?.component;

    return (
        <Container sx={{p: 3}}>
            <Typography variant="h4" gutterBottom>
                {tool?.name ?? "Unknown Tool"}
            </Typography>
            <Box my={3}>{ToolComponent ? <ToolComponent/> : <div>Tool not found</div>}</Box>
            <Button
                variant="contained"
                component={Link}
                to="/"
                startIcon={<ArrowBackIosNew/>}
                sx={{mt: 2}}
            >
                Back to Tools
            </Button>
        </Container>
    );
};

export default ToolPage;
