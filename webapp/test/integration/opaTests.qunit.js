/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["purchase/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
