'use client';

import { Container, Box } from '@mui/material';
import Grid from '@mui/material/Grid'; // Import Grid2
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import Feed from '@/components/Feed';
import RightSidebar from '@/components/RightSidebar';

export default function Home() {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Grid container spacing={3}>
          {/* Left Sidebar */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Sidebar />
          </Grid>

          {/* Main Feed */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Feed />
          </Grid>

          {/* Right Sidebar */}
          <Grid size={{ xs: 12, md: 3 }}>
            <RightSidebar />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}