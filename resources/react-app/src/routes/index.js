const components = require.context ( '.', true, /\.\/((?!index)[A-Z][A-Za-z0-9]+)$/ );

components.keys().forEach ( key => {
	module.exports[ key.substring ( 2 ) ] = components ( key ).default;
} );
