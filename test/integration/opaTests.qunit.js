/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["naruto/client/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
