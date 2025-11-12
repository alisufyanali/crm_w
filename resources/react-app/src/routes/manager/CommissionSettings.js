import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';

export default function CommissionSettings ()
{
	const { t } = useTranslation(),
	modal = {
		inputs: [
		{	name: 'name',
			required: true,
			xs: 12
		},
		{
			name: 'trades',
			label: t('partners.trades') + ' ' + t('partner.commission').toLowerCase(),
			type: 'checkboxNumeric',
			xs: 12,
			required: false
		},
		{
			name: 'deposits',
			label: t('partners.deposits') + ' ' + t('partner.commission').toLowerCase(),
			type: 'checkboxNumeric',
			xs: 12,
			required: false
		},
		{
			name: 'profitloss',
			label: t('partners.profitloss') + ' ' + t('partner.commission').toLowerCase(),
			type: 'checkboxNumeric',
			xs: 12,
			required: false
		},
		{
			name: 'commission',
			label: t('partners.newAccount') + ' ' + t('menu.bonus').toLowerCase(),
			type: 'checkboxTitle',
			xs: 12,
			required: false
		},
		{
			name: 'deposit',
			label: t('accounts.deposit'),
			type: 'numeric',
			required: false,
			xs: 6,
		},
		{
			name: 'volume',
			label: t('partners.tradeVolume'),
			type: 'numeric',
			required: false,
			xs: 6
		},
		{ name: 'groups', select: true, multiple: true, resource: 'groups', required: false, xs: 6 },
		{ name: 'accounts', select: true, multiple: true, resource: 'affiliateAccounts', required: false, xs: 6 }
	]
	},
	columns = useMemo (
		() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id'
			},
			{
				Header: t( 'common.name' ),
				accessor: 'name'
			},
			{
				Header: t( 'partners.trades' ),
				accessor: 'trades',
				Cell: ({ value }) => value + '%' || null
			},
			{
				Header: t( 'partners.deposits' ),
				accessor: 'deposits',
				Cell: ({ value }) => value + '%' || null
			},
			{
				Header: t( 'partners.profitloss' ),
				accessor: 'profitloss',
				Cell: ({ value }) => value + '%' || null
			},
			{
				Header: 'New account',
				accessor: 'commission',
				Cell: ({ value }) => '$' + value || null
			},
			{
				accessor: 'deposit',
				Cell: ({ value }) => null
			},
			{
				accessor: 'volume',
				Cell: ({ value }) => null
			}
		]),
		[ t ]
	);
	
	return (
		<React.Fragment>
			{/*<Box p={ 5 }>
				<Grid container spacing={ 2 }>
					<Grid item xs={ 3 }>
						<Typography variant="h6">{ t('partner.commission') + ' ' + t('menu.settings').toLowerCase() }</Typography>
						<FormGroup>
							<FormControlLabel
								control={ <Checkbox defaultChecked /> }
								onChange={ (event) => setTrades(event.target.checked) }
								label={ t('partners.trades') + ' ' + t('menu.commissions').toLowerCase() }
							/>
							<FormControlLabel
								control={ <Checkbox defaultChecked /> }
								onChange={ (event) => setDeposits(event.target.checked) }
								label={ t('partners.deposits') + ' ' + t('menu.commissions').toLowerCase() }
							/>
							<FormControlLabel
								control={ <Checkbox defaultChecked /> }
								onChange={ (event) => setProfitLoss(event.target.checked) }
								label={ t('partners.profitloss') + ' ' + t('menu.commissions').toLowerCase() }
							/>
							<ColorButton
								variant="contained"
								color="secondary"
							//	startIcon={<Save />}
							>
								{ t( 'common.save' ) }
							</ColorButton>
						</FormGroup>
					</Grid>
					{ trades &&
						<Grid item xs={ 3 }>
							<Box mb={ 2 }>
								<Typography variant="h6">
									{ t('partners.trades') + ' ' + t('menu.commissions').toLowerCase() }
								</Typography>
							</Box>
							<TextField
								id="amount"
								label={ t( 'partner.commission' ) }
								variant="outlined"
								size="small"
								InputProps={{
									endAdornment: <InputAdornment position="end">%</InputAdornment>
								}}
								value={ tradesCommission }
								onChange={ ( event ) => setTradesCommission( event.target.value ) }
							/>
						</Grid>
					}
					{ deposits &&
						<Grid item xs={ 3 }>
							<Box mb={ 2 }>
								<Typography variant="h6">
									{ t('partners.deposits') + ' ' + t('menu.commissions').toLowerCase() }
								</Typography>
							</Box>
							<TextField
								id="amount"
								label={ t( 'partner.commission' ) }
								variant="outlined"
								size="small"
								InputProps={{
									endAdornment: <InputAdornment position="end">%</InputAdornment>
								}}
								value={ tradesCommission }
								onChange={ ( event ) => setTradesCommission( event.target.value ) }
							/>
						</Grid>
					}
					{ profitLoss &&
						<Grid item xs={ 3 }>
							<Box mb={ 2 }>
								<Typography variant="h6">
									{ t('partners.profitloss') + ' ' + t('menu.commissions').toLowerCase() }
								</Typography>
							</Box>
							<TextField
								id="amount"
								label={ t( 'partner.commission' ) }
								variant="outlined"
								size="small"
								InputProps={{
									endAdornment: <InputAdornment position="end">%</InputAdornment>
								}}
								value={ tradesCommission }
								onChange={ ( event ) => setTradesCommission( event.target.value ) }
							/>
						</Grid>
					}
				</Grid>
			</Box>*/}
			<ResourceTable
				header={ t( 'partner.commission' ) + ' ' + t('menu.groups').toLowerCase() }
				resource="commissionGroups"
				{...{ columns, modal }}
			/>
		</React.Fragment>
	);
}
