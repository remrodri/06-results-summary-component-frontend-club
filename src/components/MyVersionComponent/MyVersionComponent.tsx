import {
  Box,
  Typography,
  Divider,
  Button,
  Card,
  CardContent,
} from "@mui/material";
import background from "../../assets/myVersionBG.jpg";
import reactionicon from "../../assets/icon-reaction.svg";
import memoryicon from "../../assets/icon-memory.svg";
import verbalicon from "../../assets/icon-verbal.svg";
import visualicon from "../../assets/icon-visual.svg";

const MyVersionComponent = () => {
  return (
    <Card
      sx={{
        // bgcolor: "#26282c",
        // color: "#fff",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        width: { xs: "20rem", md: "41.5rem" },
        height: { xs: "41rem", md: "25rem" },
        // border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "2.5rem",
        // p: "1rem",
        // boxShadow: "20px 20px 60px #202225, -20px -20px 60px #2c2e33",
        background: `url(${background}) no-repeat center center/cover`,
      }}
    >
      <CardContent
        sx={{
          height: { xs: "19rem", md: "28rem" },
          // bgcolor: "#2b2f35",
          borderRadius: { xs: "2.5rem", md: 0 },
          background:
            "linear-gradient(0deg,rgba(71, 11, 43, 1) 0%, rgba(143, 30, 79, 1) 39%, rgba(204, 61, 102, 1) 64%, rgba(245, 103, 105, 1) 85%, rgba(241, 160, 129, 1) 100%);",
          boxShadow: "0 10px 10px rgba(0, 0, 0, 0.5)",
          display: "flex",
          // alignItems: "center",
          justifyContent: {
            xs: "flex-start",
          },

          color: "#fff",
          p: "2rem",
          flexDirection: "column",
          gap: "1rem",
          width: { xs: "100%", md: "50%" },
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            fontSize: "1.5rem",
            p: { xs: "0", md: "0 0 1.5rem 0" },
          }}
        >
          Your Result
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
            background: "rgba(0, 0, 0, 0.2)",
            borderRadius: "1rem",
            p: "1rem",
            mb: { xs: 0, md: "1.5rem" },
          }}
        >
          <Box
            sx={{
              display: "flex",
              // alignItems: "baseline",
              justifyContent: "space-between",
              gap: "0.5rem",
              width: "100%",
            }}
          >
            <Typography variant="h2">76</Typography>
            <Typography
              sx={{
                fontSize: "1rem",
                fontWeight: 700,
                background: "rgba(255, 255, 255, 0.2)",
                borderRadius: "50px",
                // width: "3rem",
                // height: "3rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "0.5rem 0.75rem",
                lineHeight: 1,
              }}
            >
              GREAT
            </Typography>
          </Box>

          <Box
            sx={{
              width: "100%",
              height: "0.5rem",
              background: "rgba(255, 255, 255, 0.2)",
              borderRadius: "0.25rem",
            }}
          >
            <Box
              sx={{
                width: "76%",
                height: "100%",
                background: "rgba(255, 255, 255, 0.5)",
                borderRadius: "0.25rem",
              }}
            ></Box>
          </Box>
          <Typography
            variant="body1"
            sx={{
              fontSize: "0.875rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            of 100
          </Typography>
        </Box>
        <Divider
          sx={{
            backgroundColor: "rgba(58, 58, 58, 0.61)61)",
            mb: { xs: "0", md: "1rem" },
          }}
        />
        <Typography variant="body2">
          You scored higher than 65% of the people who have taken these tests.
        </Typography>
      </CardContent>
      <CardContent
        sx={{
          p: "1rem",
          height: "100%",
          width: { xs: "100%", md: "50%" },
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            fontSize: "1.25rem",
            color: "white",
            mb: "1rem",
            mt: { xs: "0", md: "1rem" },
          }}
        >
          Summary
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            color: "white",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              padding: "0.5rem",
              borderRadius: "0.25rem",
              boxShadow:
                "5px 5px 10px rgba(45, 48, 61, 1), -5px -5px 10px rgba(45, 48, 61, 1)",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.2)",
              },
              width: "100%",
              height: "100%",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <img src={reactionicon} alt="reaction" />
              <Typography variant="body1">Reaction</Typography>
            </Box>
            <Typography variant="body1" sx={{ fontWeight: 700 }}>
              80 / 100
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              padding: "0.5rem",
              borderRadius: "0.25rem",
              boxShadow:
                "5px 5px 10px rgba(45, 48, 61, 1), -5px -5px 10px rgba(45, 48, 61, 1)",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.2)",
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <img src={memoryicon} alt="memory" />
              <Typography variant="body1">Memory</Typography>
            </Box>
            <Typography variant="body1" sx={{ fontWeight: 700 }}>
              92 / 100
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              padding: "0.5rem",
              borderRadius: "0.25rem",
              boxShadow:
                "5px 5px 10px rgba(45, 48, 61, 1), -5px -5px 10px rgba(45, 48, 61, 1)",
              "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.2)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <img src={verbalicon} alt="verbal" />
              <Typography variant="body1">Verbal</Typography>
            </Box>
            <Typography variant="body1" sx={{ fontWeight: 700 }}>
              61 / 100
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              padding: "0.5rem",
              borderRadius: "0.25rem",
              boxShadow:
                "5px 5px 10px rgba(45, 48, 61, 1), -5px -5px 10px rgba(45, 48, 61, 1)",
              "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.2)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <img src={visualicon} alt="visual" />
              <Typography variant="body1">Visual</Typography>
            </Box>
            <Typography variant="body1" sx={{ fontWeight: 700 }}>
              72 / 100
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            // p: "1rem 0",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
          }}
        >
          <Button
            variant="contained"
            color="primary"
            sx={{
              width: "100%",
              borderRadius: "1rem",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              "&:hover": {
                background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                transform: "translateY(-2px)",
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
              },
            }}
          >
            Continue
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default MyVersionComponent;
