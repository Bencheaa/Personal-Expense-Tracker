import { Paper, Stack, Typography } from '@mui/material';

const toneColors = {
  positive: 'success.dark',
  negative: 'error.dark',
  income: 'success.dark',
  expense: 'text.primary',
  neutral: 'primary.dark',
};

export default function StatCard({
  label,
  value,
  description,
  tone = 'neutral',
}) {
  const labelId = `stat-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <Paper
      component="section"
      elevation={0}
      aria-labelledby={labelId}
      sx={{ height: '100%', p: { xs: 2.5, md: 3 } }}
    >
      <Stack spacing={1}>
        <Typography
          component="h2"
          id={labelId}
          variant="overline"
          color="text.secondary"
          fontWeight={700}
          letterSpacing="0.08em"
        >
          {label}
        </Typography>
        <Typography
          variant="h4"
          color={toneColors[tone] ?? toneColors.neutral}
          sx={{ fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' }}
        >
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Stack>
    </Paper>
  );
}
