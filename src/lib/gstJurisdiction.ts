/**
 * Statutory Indian Postal Circle & GST Place-of-Supply Resolver.
 * Seller Location: Nashik, Maharashtra (State Code: 27).
 * Intra-State (Maharashtra) -> CGST + SGST
 * Inter-State (All other states/UTs) -> IGST Only
 */

const GSTIN_STATE_MAP: Record<string, string> = {
  '01': 'Jammu & Kashmir',
  '02': 'Himachal Pradesh',
  '03': 'Punjab',
  '04': 'Chandigarh',
  '05': 'Uttarakhand',
  '06': 'Haryana',
  '07': 'Delhi',
  '08': 'Rajasthan',
  '09': 'Uttar Pradesh',
  '10': 'Bihar',
  '11': 'Sikkim',
  '12': 'Arunachal Pradesh',
  '13': 'Nagaland',
  '14': 'Manipur',
  '15': 'Mizoram',
  '16': 'Tripura',
  '17': 'Meghalaya',
  '18': 'Assam',
  '19': 'West Bengal',
  '20': 'Jharkhand',
  '21': 'Odisha',
  '22': 'Chhattisgarh',
  '23': 'Madhya Pradesh',
  '24': 'Gujarat',
  '26': 'Dadra & Nagar Haveli and Daman & Diu',
  '27': 'Maharashtra',
  '29': 'Karnataka',
  '30': 'Goa',
  '31': 'Lakshadweep',
  '32': 'Kerala',
  '33': 'Tamil Nadu',
  '34': 'Puducherry',
  '35': 'Andaman & Nicobar Islands',
  '36': 'Telangana',
  '37': 'Andhra Pradesh',
  '38': 'Ladakh'
};

export function getStateFromPincode(pincode: string): { state: string; isMaharashtra: boolean } {
  const clean = (pincode || '').replace(/\D/g, '');
  if (clean.length < 2) return { state: '', isMaharashtra: false };
  const p2 = parseInt(clean.substring(0, 2), 10);
  const p3 = clean.substring(0, 3);

  if (p3 === '403') return { state: 'Goa', isMaharashtra: false };
  if (p2 >= 40 && p2 <= 44) return { state: 'Maharashtra', isMaharashtra: true };

  if (p2 === 11) return { state: 'Delhi', isMaharashtra: false };
  if (p2 === 12 || p2 === 13) return { state: 'Haryana', isMaharashtra: false };
  if (p2 >= 14 && p2 <= 16) return { state: 'Punjab', isMaharashtra: false };
  if (p2 === 17) return { state: 'Himachal Pradesh', isMaharashtra: false };
  if (p2 === 18 || p2 === 19) return { state: 'Jammu & Kashmir', isMaharashtra: false };
  if (p2 >= 20 && p2 <= 28) return { state: 'Uttar Pradesh', isMaharashtra: false };
  if (p2 >= 30 && p2 <= 34) return { state: 'Rajasthan', isMaharashtra: false };
  if (p2 >= 36 && p2 <= 39) return { state: 'Gujarat', isMaharashtra: false };
  if (p2 >= 45 && p2 <= 48) return { state: 'Madhya Pradesh', isMaharashtra: false };
  if (p2 === 49) return { state: 'Chhattisgarh', isMaharashtra: false };
  if (p2 >= 50 && p2 <= 53) return { state: 'Telangana', isMaharashtra: false };
  if (p2 >= 56 && p2 <= 59) return { state: 'Karnataka', isMaharashtra: false };
  if (p2 >= 60 && p2 <= 64) return { state: 'Tamil Nadu', isMaharashtra: false };
  if (p2 >= 67 && p2 <= 69) return { state: 'Kerala', isMaharashtra: false };
  if (p2 >= 70 && p2 <= 74) return { state: 'West Bengal', isMaharashtra: false };
  if (p2 >= 75 && p2 <= 77) return { state: 'Odisha', isMaharashtra: false };
  if (p2 >= 78 && p2 <= 79) return { state: 'Assam', isMaharashtra: false };
  if (p2 >= 80 && p2 <= 85) return { state: 'Bihar', isMaharashtra: false };

  return { state: 'Other', isMaharashtra: false };
}

export function resolveGstJurisdiction(
  pincode: string,
  stateName: string,
  gstin?: string
): {
  isMaharashtra: boolean;
  isInterState: boolean;
  state: string;
  placeOfSupply: string;
  supplyType: string;
} {
  const cleanPin = (pincode || '').replace(/\D/g, '');
  const pinRes = getStateFromPincode(cleanPin);
  const cleanState = (stateName || '').trim();
  const cleanGstin = (gstin || '').trim().toUpperCase();
  const gstinCode = /^\d{2}/.test(cleanGstin) ? cleanGstin.substring(0, 2) : '';

  let isMH: boolean;
  let resolvedState: string;

  if (cleanPin.length >= 2) {
    isMH = pinRes.isMaharashtra || cleanState.toLowerCase().includes('maharashtra');
    resolvedState = isMH
      ? 'Maharashtra'
      : (cleanState && !cleanState.toLowerCase().includes('maharashtra')
          ? cleanState
          : (pinRes.state && pinRes.state !== 'Other' ? pinRes.state : 'Outside Maharashtra'));
  } else if (cleanState) {
    isMH = cleanState.toLowerCase().includes('maharashtra');
    resolvedState = isMH ? 'Maharashtra' : cleanState;
  } else if (gstinCode) {
    isMH = gstinCode === '27';
    resolvedState = GSTIN_STATE_MAP[gstinCode] || (isMH ? 'Maharashtra' : 'Outside Maharashtra');
  } else {
    isMH = true;
    resolvedState = 'Maharashtra';
  }

  const isInterState = !isMH;
  const placeOfSupply = isMH
    ? 'Maharashtra (27)'
    : `${resolvedState}${gstinCode && gstinCode !== '27' ? ` (${gstinCode})` : ''} (Inter-State)`;
  const supplyType = isMH ? 'Intra-State (CGST 9% + SGST 9%)' : 'Inter-State (IGST 18% Only)';

  return {
    isMaharashtra: isMH,
    isInterState,
    state: resolvedState,
    placeOfSupply,
    supplyType
  };
}
