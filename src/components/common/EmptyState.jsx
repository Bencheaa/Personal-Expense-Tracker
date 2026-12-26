import { Button, Paper, Stack, Typography } from '@mui/material';

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  titleComponent = 'h2',
  titleVariant = 'h6',
}) {
  return (
    <Paper component="section" elevation={0} sx={{ p: { xs: 2.5, md: 3 } }}>
      <Stack spacing={1.5} sx={{ alignItems: 'flex-start' }}>
        <Typography component={titleComponent} variant={titleVariant}>
          {title}
        </Typography>
        <Typography color="text.secondary">{description}</Typography>
        {((actionLabel && onAction) ||
          (secondaryActionLabel && onSecondaryAction)) && (
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
            {actionLabel && onAction && (
              <Button variant="contained" onClick={onAction}>
                {actionLabel}
              </Button>
            )}
            {secondaryActionLabel && onSecondaryAction && (
              <Button variant="outlined" onClick={onSecondaryAction}>
                {secondaryActionLabel}
              </Button>
            )}
          </Stack>
        )}
      </Stack>
    </Paper>
  );
}
