import { Box, Container, Typography } from '@mui/material';
import MainLayout from '../layouts/main';
import PartnerEnquiryForm from 'src/sections/partner/PartnerEnquiryForm';

PartnerWithUsPage.getLayout = (page: React.ReactElement) => (
  <MainLayout metaTitle="Partner With Us">{page}</MainLayout>
);

export default function PartnerWithUsPage() {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="md">
        <Typography variant="h3" gutterBottom>
          Partner With Us
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 4 }}>
          We welcome organisations, businesses, institutions and individuals
          interested in collaborating with THRIVE to support entrepreneurship
          and business growth. Tell us about your organisation and the
          partnership you have in mind.
        </Typography>

        <PartnerEnquiryForm />
      </Container>
    </Box>
  );
}
