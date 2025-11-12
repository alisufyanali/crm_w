const req = require.context ( '.', true, /\.\/((?!index)[A-Za-z0-9]+)$/ );

req.keys().forEach ( key => {
	const current = req ( key ).default;

	if ( !current ) return;

	module.exports[ key.substring ( 2 ) ] = current;
} );
