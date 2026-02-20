ts:
	npx tsc

pack:
	npx webpack --config webpack.config.js

run:
	node jsBuild/xoServer.js

all: ts pack run
