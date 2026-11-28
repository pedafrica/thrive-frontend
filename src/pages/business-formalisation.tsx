import { Box, Container, Typography } from '@mui/material';
import MainLayout from '../layouts/main';
import FormalisationEnquiryForm from 'src/sections/formalisation/FormalisationEnquiryForm';

BusinessFormalisationPage.getLayout = (page: React.ReactElement) => (
  <MainLayout metaTitle="Business Formalisation">{page}</MainLayout>
);

export default function BusinessFormalisationPage() {
  return (
    <Box sx={{ py: 8 }}>
      <Container maxWidth="md">
        <Typography variant="h3" gutterBottom>
          Business Formalisation
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Get practical support with registering and formalising your business,
          understanding your options and navigating relevant documentation.
        </Typography>

        <FormalisationEnquiryForm />
      </Container>
    </Box>
  );
}
