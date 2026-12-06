import { Button, Paper, Stack, Typography } from '@mui/material';

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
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
        {actionLabel && onAction && (
          <Button variant="outlined" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </Stack>
    </Paper>
  );
}
