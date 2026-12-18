import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getConfiguredGaMeasurementId,
  initGoogleAnalytics,
  isValidGaMeasurementId,
  normalizeGaMeasurementId,
  trackPageView,
} from './analytics';

test('normalizeGaMeasurementId accepts valid GA4 G- IDs and rejects empty or placeholder IDs', () => {
  assert.equal(normalizeGaMeasurementId(' g-abc123def4 '), 'G-ABC123DEF4');
  assert.equal(isValidGaMeasurementId('G-9XYZ1234AB'), true);

  assert.equal(normalizeGaMeasurementId(''), '');
  assert.equal(normalizeGaMeasurementId('   '), '');
  assert.equal(normalizeGaMeasurementId('G-XXXXXXXXXX'), '');
  assert.equal(normalizeGaMeasurementId('G-0000000000'), '');
  assert.equal(normalizeGaMeasurementId('G-TEST12345'), '');
  assert.equal(normalizeGaMeasurementId('UA-123456-1'), '');
  assert.equal(isValidGaMeasurementId('G-EXAMPLE1'), false);
  assert.equal(getConfiguredGaMeasurementId(), '');
});

test('initGoogleAnalytics and trackPageView safely no-op outside browser or without valid Measurement ID', () => {
  assert.equal(initGoogleAnalytics(''), false);
  assert.equal(initGoogleAnalytics('G-XXXXXXXXXX'), false);
  assert.equal(trackPageView('/services/car-shades', 'مظلات السيارات'), false);
});
