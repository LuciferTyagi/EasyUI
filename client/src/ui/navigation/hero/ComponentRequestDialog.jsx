import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  Box,
  IconButton,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  useMediaQuery,
  useTheme,
  Fade,
  Alert,
} from '@mui/material';
import { Close as CloseIcon, Send as SendIcon } from '@mui/icons-material';

const ComponentRequestDialog = ({ open, onClose }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    componentType: '',
    description: '',
    timeline: '',
    budget: '',
    features: []
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const componentTypes = [
    'UI Components',
    'Dashboard Components',
    'Form Components',
    'Navigation Components',
    'Data Visualization',
    'E-commerce Components',
    'Custom Components'
  ];

  const timelineOptions = [
    'Less than 1 week',
    '1-2 weeks',
    '2-4 weeks',
    '1-2 months',
    '2+ months'
  ];

  const featureOptions = [
    'Responsive Design',
    'Dark Mode Support',
    'Accessibility (a11y)',
    'TypeScript Support',
    'Animation/Transitions',
    'Mobile-First',
    'SEO Optimized',
    'Performance Optimized'
  ];

  const handleInputChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleFeatureToggle = (feature) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.componentType) newErrors.componentType = 'Component type is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.timeline) newErrors.timeline = 'Timeline is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Form submitted:', formData);
      setSubmitSuccess(true);
      
      // Reset form after success
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          company: '',
          componentType: '',
          description: '',
          timeline: '',
          budget: '',
          features: []
        });
        setSubmitSuccess(false);
        onClose();
      }, 2000);
      
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
      // Reset form state
      setTimeout(() => {
        setErrors({});
        setSubmitSuccess(false);
      }, 300);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      fullScreen={isMobile}
      TransitionComponent={Fade}
      transitionDuration={300}
      PaperProps={{
        sx: {
          borderRadius: isMobile ? 0 : 3,
          bgcolor: '#ffffff',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid #e5e7eb',
        }
      }}
      BackdropProps={{
        sx: {
          bgcolor: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(8px)',
        }
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          p: 3,
          borderBottom: '1px solid #f3f4f6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography 
            variant="h5" 
            component="h2"
            sx={{ 
              fontWeight: 700,
              color: '#111827',
              fontSize: { xs: '1.25rem', sm: '1.5rem' }
            }}
          >
            Request Components
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: '#6b7280',
              mt: 0.5 
            }}
          >
            Tell us about your component requirements
          </Typography>
        </Box>
        <IconButton
          onClick={handleClose}
          disabled={isSubmitting}
          sx={{
            color: '#6b7280',
            '&:hover': {
              color: '#374151',
              bgcolor: '#f9fafb',
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ p: 3 }}>
        {submitSuccess && (
          <Alert 
            severity="success" 
            sx={{ mb: 3 }}
          >
            Request submitted successfully! We'll get back to you soon.
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Personal Information */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size='small'
                label="Full Name"
                value={formData.name}
                onChange={handleInputChange('name')}
                error={!!errors.name}
                helperText={errors.name}
                required
                disabled={isSubmitting}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#fafafa',
                    '&:hover': { bgcolor: '#f5f5f5' },
                    '&.Mui-focused': { bgcolor: '#ffffff' },
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={handleInputChange('email')}
                error={!!errors.email}
                helperText={errors.email}
                required
                disabled={isSubmitting}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#fafafa',
                    '&:hover': { bgcolor: '#f5f5f5' },
                    '&.Mui-focused': { bgcolor: '#ffffff' },
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                size="small"
                label="Company (Optional)"
                value={formData.company}
                onChange={handleInputChange('company')}
                disabled={isSubmitting}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#fafafa',
                    '&:hover': { bgcolor: '#f5f5f5' },
                    '&.Mui-focused': { bgcolor: '#ffffff' },
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl 
                fullWidth 
                error={!!errors.componentType}
                disabled={isSubmitting}
              >
                <InputLabel>Component Type</InputLabel>
                <Select
                size="small"
                  value={formData.componentType}
                  label="Component Type"
                  onChange={handleInputChange('componentType')}
                  sx={{
                    bgcolor: '#fafafa',
                    '&:hover': { bgcolor: '#f5f5f5' },
                    '&.Mui-focused': { bgcolor: '#ffffff' },
                  }}
                >
                  {componentTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
                {errors.componentType && (
                  <Typography variant="caption" color="error" sx={{ ml: 2, mt: 0.5 }}>
                    {errors.componentType}
                  </Typography>
                )}
              </FormControl>
            </Grid>

            {/* Project Details */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Project Description"
                multiline
                rows={4}
                value={formData.description}
                onChange={handleInputChange('description')}
                error={!!errors.description}
                helperText={errors.description || 'Describe your component requirements, functionality, and any specific needs'}
                required
                disabled={isSubmitting}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#fafafa',
                    '&:hover': { bgcolor: '#f5f5f5' },
                    '&.Mui-focused': { bgcolor: '#ffffff' },
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl 
                fullWidth 
                error={!!errors.timeline}
                disabled={isSubmitting}
              >
                <InputLabel>Timeline</InputLabel>
                <Select
                  value={formData.timeline}
                  label="Timeline"
                  onChange={handleInputChange('timeline')}
                  sx={{
                    bgcolor: '#fafafa',
                    '&:hover': { bgcolor: '#f5f5f5' },
                    '&.Mui-focused': { bgcolor: '#ffffff' },
                  }}
                >
                  {timelineOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
                {errors.timeline && (
                  <Typography variant="caption" color="error" sx={{ ml: 2, mt: 0.5 }}>
                    {errors.timeline}
                  </Typography>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Budget Range (Optional)"
                value={formData.budget}
                onChange={handleInputChange('budget')}
                disabled={isSubmitting}
                placeholder="e.g., $1,000 - $5,000"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#fafafa',
                    '&:hover': { bgcolor: '#f5f5f5' },
                    '&.Mui-focused': { bgcolor: '#ffffff' },
                  },
                }}
              />
            </Grid>

            {/* Features */}
            <Grid item xs={12}>
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  mb: 2, 
                  color: '#374151',
                  fontWeight: 600 
                }}
              >
                Desired Features (Optional)
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {featureOptions.map((feature) => (
                  <Chip
                    key={feature}
                    label={feature}
                    onClick={() => !isSubmitting && handleFeatureToggle(feature)}
                    variant={formData.features.includes(feature) ? 'filled' : 'outlined'}
                    disabled={isSubmitting}
                    sx={{
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      bgcolor: formData.features.includes(feature) ? '#111827' : 'transparent',
                      color: formData.features.includes(feature) ? '#ffffff' : '#374151',
                      borderColor: '#d1d5db',
                      '&:hover': {
                        bgcolor: formData.features.includes(feature) ? '#374151' : '#f9fafb',
                      },
                    }}
                  />
                ))}
              </Box>
            </Grid>
          </Grid>
        </Box>
      </DialogContent>

      {/* Actions */}
      <DialogActions
        sx={{
          p: 3,
          borderTop: '1px solid #f3f4f6',
          gap: 2,
        }}
      >
        <Button
        size="small"
          onClick={handleClose}
          disabled={isSubmitting}
          sx={{
            color: '#6b7280',
            '&:hover': {
              bgcolor: '#f9fafb',
              color: '#374151',
            },
          }}
        >
          Cancel
        </Button>
        <Button
        size="small"
          type="submit"
          onClick={handleSubmit}
          disabled={isSubmitting}
          startIcon={isSubmitting ? null : <SendIcon />}
          sx={{
            bgcolor: '#111827',
            color: '#ffffff',
            px: 3,
            py: 1.5,
            '&:hover': {
              bgcolor: '#374151',
            },
            '&:disabled': {
              bgcolor: '#d1d5db',
              color: '#9ca3af',
            },
          }}
        >
          {isSubmitting ? 'Sending...' : 'Send Request'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ComponentRequestDialog;
