import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { Stack, Typography, MenuItem } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { creator } from 'src/actions';
import FormProvider, {
  RHFTextField,
  RHFCheckbox,
} from 'src/components/hook-form';
import { useSnackbar } from 'src/components/snackbar';

const assistanceTypes = [
  'Business Legal Guidance',
  'Contract & Agreement Support',
  'Business Compliance Guidance',
  'Legal Documentation Assistance',
  'Legal Referrals',
  'Entrepreneurial Rights & Legal Awareness',
  'Other',
];

const businessStructures = [
  'Sole Proprietorship / Business Name',
  'Limited Liability Company',
  'Partnership',
  'Non-Profit Organisation',
  'Other',
  'Unsure',
];

const issueStatuses = [
  'Just seeking guidance',
  'Issue has arisen',
  'In discussion or negotiation',
  'Formal notice or proceeding received',
  'Other',
];

const urgencyOptions = [
  'No immediate deadline',
  'Within 30 days',
  'Within 7 days',
  'Urgent',
  'Not sure',
];

const LegalSupportSchema = Yup.object().shape({
  fullName: Yup.string().required('Full name is required'),
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
  organisationName: Yup.string().required('Business / Organisation name is required'),
  country: Yup.string().required('Country is required'),
  state: Yup.string().required('State / Region is required'),
  industry: Yup.string().required('Business industry is required'),
  businessStructure: Yup.string().required('Select a business structure'),
  assistanceType: Yup.string().required('Select the legal assistance required'),
  issueDescription: Yup.string().required('Please describe the legal issue'),
  issueStatus: Yup.string().required('Select the current status'),
  desiredOutcome: Yup.string().required('Please describe your desired outcome'),
  urgency: Yup.string().required('Select the urgency'),
  additionalInformation: Yup.string(),
  privacyConsent: Yup.boolean().oneOf([true], 'Consent is required'),
});

type FormValues = Yup.InferType<typeof LegalSupportSchema>;

const defaultValues: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  organisationName: '',
  country: '',
  state: '',
  industry: '',
  businessStructure: '',
  assistanceType: '',
  issueDescription: '',
  issueStatus: '',
  desiredOutcome: '',
  urgency: '',
  additionalInformation: '',
  privacyConsent: false,
};

export default function LegalSupportEnquiryForm() {
  const { enqueueSnackbar } = useSnackbar();

  const methods = useForm<FormValues>({
    resolver: yupResolver(LegalSupportSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = async (data: FormValues) => {
    try {
      const { privacyConsent, ...details } = data;

      const response = await creator('submitEnquiry', {
        type: 'legal_support',
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        country: data.country,
        state: data.state,
        organisationName: data.organisationName,
        details: {
          ...details,
          privacyConsent,
        },
      });

      enqueueSnackbar(
        `Enquiry submitted successfully. Reference: ${response.reference}`,
        { variant: 'success' }
      );

      reset(defaultValues);
    } catch (error: any) {
      enqueueSnackbar(error?.message || 'Unable to submit your enquiry.', {
        variant: 'error',
      });
    }
  };

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={3}>
        <Typography variant="h4">Business Legal Support</Typography>

        <Typography variant="body2" color="text.secondary">
          Tell us about your business and the legal support you are looking
          for. Please avoid including confidential information or uploading
          sensitive legal documents at this initial stage.
        </Typography>

        <RHFTextField name="fullName" label="Full Name" />
        <RHFTextField name="email" label="Email Address" />
        <RHFTextField name="phone" label="Phone Number" />
        <RHFTextField name="organisationName" label="Business / Organisation Name" />
        <RHFTextField name="country" label="Country" />
        <RHFTextField name="state" label="State / Region" />
        <RHFTextField name="industry" label="Business Industry" />

        <RHFTextField
          name="businessStructure"
          label="Business Structure"
          select
        >
          {businessStructures.map((structure) => (
            <MenuItem key={structure} value={structure}>
              {structure}
            </MenuItem>
          ))}
        </RHFTextField>

        <RHFTextField
          name="assistanceType"
          label="Type of Legal Assistance Required"
          select
        >
          {assistanceTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </RHFTextField>

        <RHFTextField
          name="issueDescription"
          label="Briefly Describe the Legal Issue"
          multiline
          rows={4}
        />

        <RHFTextField
          name="issueStatus"
          label="Current Status of the Issue"
          select
        >
          {issueStatuses.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </RHFTextField>

        <RHFTextField
          name="desiredOutcome"
          label="What Outcome Are You Seeking?"
          multiline
          rows={3}
        />

        <RHFTextField
          name="urgency"
          label="Urgency / Relevant Deadline"
          select
        >
          {urgencyOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </RHFTextField>

        <RHFTextField
          name="additionalInformation"
          label="Additional Information (Optional)"
          multiline
          rows={3}
        />

        <RHFCheckbox
          name="privacyConsent"
          label="I consent to THRIVE collecting and processing the information provided to respond to my enquiry."
        />

        <LoadingButton
          type="submit"
          size="large"
          variant="contained"
          loading={isSubmitting}
        >
          Submit Legal Support Enquiry
        </LoadingButton>
      </Stack>
    </FormProvider>
  );
}
