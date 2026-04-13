"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportStatus = exports.ReportType = void 0;
var ReportType;
(function (ReportType) {
    ReportType["Blood"] = "Ematologico";
    ReportType["Radiology"] = "Radiologico";
    ReportType["Cardiology"] = "Cardiologico";
    ReportType["General"] = "Generale";
})(ReportType || (exports.ReportType = ReportType = {}));
var ReportStatus;
(function (ReportStatus) {
    ReportStatus["Draft"] = "Bozza";
    ReportStatus["Final"] = "Definitivo";
})(ReportStatus || (exports.ReportStatus = ReportStatus = {}));
//# sourceMappingURL=types.js.map