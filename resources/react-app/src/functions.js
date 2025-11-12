export function formatPrice ( price, unit = '' )
{
	var finalPrice = String ( Math.round ( price ) || '0' ).replace ( /(.)(?=(\d{3})+$)/g, '$1 ' );
	return unit + finalPrice;
}

export function objToURIParamString ( params )
{
	const pairs = [];

	for ( let name in params )
	{
		let value = params[ name ];

		if ( value !== undefined && value !== '' ) pairs.push (
			Array.isArray ( value ) ?
				arrayToURIParamString ( name, value )
					: `${ name }=${ typeof value === 'object' ? JSON.stringify ( value ) : value }`
		);
	}

	return pairs.length ? '?' + pairs.join ( '&' ) : '';
}

function arrayToURIParamString ( name, arr )
{
	return arr.map ( value => `${ name }[]=${ value }` )
		.join ( '&' );
}

export function getFormikFieldErrorProps ( form, field )
{
	const { name } = field,
		{ touched, errors } = form,
		helperText = touched[ name ] && errors[ name ];

	return { helperText, error: !!helperText };
}

export function getCroppedImg ( image, crop, fileName = 'img.jpg' )
{
	const canvas = document.createElement ( 'canvas' ),
		scaleX = image.naturalWidth / image.width,
		scaleY = image.naturalHeight / image.height;

	canvas.width = crop.width;
	canvas.height = crop.height;

	const ctx = canvas.getContext ( '2d' );

	ctx.drawImage (
		image,
		crop.x * scaleX,
		crop.y * scaleY,
		crop.width * scaleX,
		crop.height * scaleY,
		0,
		0,
		crop.width,
		crop.height
	);

	return new Promise ( ( resolve, reject ) => {
		canvas.toBlob (
			blob => {
				if ( !blob ) return reject ( 'Canvas is empty!' );

				blob.name = fileName;

				resolve ( blob );
			},
			'image/jpeg'
		);
	} );
}

export function generateCode ( length )
{
	let result = '';

	const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
		charactersLength = characters.length;

	for ( let i = 0; i < length; i++ )
	{
		result += characters.charAt (
			Math.floor (
				Math.random() * charactersLength
			)
		);
	}

	return result;
}

export function capitalizeFirstLetter ( str )
{
	str = String ( str );

	return str.charAt ( 0 ).toUpperCase() + str.slice ( 1 );
}

export function prepareCommissions( locales, data, t ) {
	return Object.entries( locales ).map( ( [ key, value ] ) => {
		return { "name": value, "value": Number(data?.[key].replace('$', '')) }
	}).filter( ( value ) => value.name !== t( 'partners.total' ) );
}

export function prepareReferrals( locales, data, t ) {
	return Object.entries( locales ).map( ( [ key, value ] ) => {
		if( key === 'total' ) {
			return { "name": t('partners.other'), "value": data?.[key] - data?.['kyc'] - data?.['credited'] }
		} else {
			return { "name": value, "value": data?.[key] }
		}
	}).filter( ( value ) => value.name !== t( 'partners.earned' ) );
}

export function prepareDeposits( data ) {
	return data?.map( ( value ) => {
		return { "name": value.Account, "value": value.Commission }
	});
}