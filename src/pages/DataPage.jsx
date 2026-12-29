import { useRef, useState } from 'react';
import {
  DeleteOutlineRounded,
  DownloadRounded,
  RestartAltRounded,
  UploadFileRounded,
} from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';
import { useTransactions } from '../context/TransactionsContext.jsx';
import {
  downloadBackup,
  getLastBackupDate,
  MAX_BACKUP_FILE_BYTES,
  parseBackup,
} from '../services/backupService.js';
import usePageTitle from '../hooks/usePageTitle.js';

const dateTimeFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

function Section({ title, description, children }) {
  return (
    <Paper component="section" elevation={0} sx={{ p: { xs: 2.5, md: 3 } }}>
      <Stack spacing={1.5} sx={{ alignItems: 'flex-start' }}>
        <Typography component="h2" variant="h6">
          {title}
        </Typography>
        <Typography color="text.secondary">{description}</Typography>
        {children}
      </Stack>
    </Paper>
  );
}

export default function DataPage() {
  usePageTitle('Your data');
  const {
    transactions,
    isLoading,
    replaceTransactions,
    resetDemoData,
    showToast,
  } = useTransactions();
  const fileInputRef = useRef(null);
  const [lastBackup, setLastBackup] = useState(() => getLastBackupDate());
  const [importError, setImportError] = useState(null);
  const [pendingImport, setPendingImport] = useState(null);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState('demo');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  if (isLoading) {
    return (
      <Box
        role="status"
        aria-label="Loading your data"
        sx={{ display: 'grid', minHeight: '40vh', placeItems: 'center' }}
      >
        <CircularProgress aria-label="Loading your data" />
      </Box>
    );
  }

  const count = transactions.length;
  const countLabel = `${count} ${count === 1 ? 'transaction' : 'transactions'}`;

  const handleDownload = () => {
    setLastBackup(downloadBackup(transactions));
    showToast('Backup downloaded.');
  };

  const handleFileChange = async (event) => {
    const [file] = event.target.files;
    event.target.value = '';
    setImportError(null);

    if (!file) {
      return;
    }

    if (file.size > MAX_BACKUP_FILE_BYTES) {
      setImportError('This file is too large to be a backup from this app.');
      return;
    }

    try {
      const result = parseBackup(await file.text());
      setPendingImport({ ...result, fileName: file.name });
      setIsImportOpen(true);
    } catch (error) {
      setImportError(error.message);
    }
  };

  const handleImport = () => {
    replaceTransactions(pendingImport.transactions);
    showToast(
      `Restored ${pendingImport.transactions.length} transactions from your backup.`,
    );
    setIsImportOpen(false);
  };

  const confirmations = {
    demo: {
      title: 'Load demo data?',
      description:
        'This replaces your current ledger with the sample transactions. Download a backup first if you want to keep your entries.',
      confirmLabel: 'Load demo data',
      run: () => {
        resetDemoData();
        showToast('Demo data loaded.');
      },
    },
    clear: {
      title: 'Delete all transactions?',
      description: `All ${countLabel} will be removed from this browser. This cannot be undone unless you have a backup.`,
      confirmLabel: 'Delete everything',
      run: () => {
        replaceTransactions([]);
        showToast('All transactions deleted.');
      },
    },
  };
  const activeConfirmation = confirmations[confirmAction];
  const openConfirmation = (action) => {
    setConfirmAction(action);
    setIsConfirmOpen(true);
  };

  return (
    <Stack spacing={3}>
      <Box component="header">
        <Typography component="h1" variant="h1">
          Your data
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Your ledger is saved only in this browser. Download a backup now and
          then, so clearing your browser data never costs you your history.
        </Typography>
      </Box>

      <Section
        title="Download a backup"
        description={`Save all ${countLabel} to a file on your device. You can restore it later in any browser.`}
      >
        <Typography variant="body2" color="text.secondary">
          Last backup:{' '}
          {lastBackup
            ? dateTimeFormatter.format(new Date(lastBackup))
            : 'never'}
        </Typography>
        <Button
          variant="contained"
          startIcon={<DownloadRounded />}
          onClick={handleDownload}
        >
          Download backup
        </Button>
      </Section>

      <Section
        title="Restore from a backup"
        description="Open a backup file to replace the current ledger with the transactions it contains."
      >
        {importError && (
          <Alert
            severity="error"
            onClose={() => setImportError(null)}
            sx={{ alignSelf: 'stretch' }}
          >
            {importError}
          </Alert>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={handleFileChange}
        />
        <Button
          variant="outlined"
          startIcon={<UploadFileRounded />}
          onClick={() => fileInputRef.current?.click()}
        >
          Choose backup file
        </Button>
      </Section>

      <Section
        title="Start over"
        description="Explore the app with sample data, or clear the ledger to begin from zero."
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{ alignSelf: { xs: 'stretch', sm: 'auto' } }}
        >
          <Button
            variant="outlined"
            startIcon={<RestartAltRounded />}
            onClick={() => openConfirmation('demo')}
          >
            Load demo data
          </Button>
          <Button
            color="error"
            variant="outlined"
            startIcon={<DeleteOutlineRounded />}
            disabled={count === 0}
            onClick={() => openConfirmation('clear')}
          >
            Delete all transactions
          </Button>
        </Stack>
      </Section>

      <ConfirmDialog
        open={isImportOpen}
        title="Restore this backup?"
        description={
          pendingImport
            ? `"${pendingImport.fileName}" contains ${pendingImport.transactions.length} transactions. They will replace the ${countLabel} currently saved.${
                pendingImport.skipped > 0
                  ? ` ${pendingImport.skipped} damaged entries in the file will be skipped.`
                  : ''
              }`
            : ''
        }
        confirmLabel="Restore backup"
        onClose={() => setIsImportOpen(false)}
        onConfirm={handleImport}
      />
      <ConfirmDialog
        open={isConfirmOpen}
        title={activeConfirmation.title}
        description={activeConfirmation.description}
        confirmLabel={activeConfirmation.confirmLabel}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          activeConfirmation.run();
          setIsConfirmOpen(false);
        }}
      />
    </Stack>
  );
}
