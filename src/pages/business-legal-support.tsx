import { Box, Container, Typography } from '@mui/material';
import MainLayout from '../layouts/main';
import LegalSupportEnquiryForm from 'src/sections/legal-support/LegalSupportEnquiryForm';

BusinessLegalSupportPage.getLayout = (page: React.ReactElement) => (
  <MainLayout metaTitle="Business Legal Support">{page}</MainLayout>
);

export default function BusinessLegalSupportPage() {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="md">
        <Typography variant="h3" gutterBottom>
          Business Legal Support
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Access business-focused legal support, documentation assistance and
          referrals to qualified legal practitioners where appropriate. Legal
          services are provided by qualified practitioners, not by THRIVE itself.
        </Typography>

        <LegalSupportEnquiryForm />
      </Container>
    </Box>
  );
}
