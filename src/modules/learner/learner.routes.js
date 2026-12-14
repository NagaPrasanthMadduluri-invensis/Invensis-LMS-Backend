import { Router } from "express";
import * as ctrl from "./learner.controller.js";
import * as ticketCtrl from "../tickets/tickets.controller.js";
import { verifyToken } from "../../middleware/verify-token.js";
import { asyncHandler } from "../../lib/async-handler.js";

const router = Router();

// Learner dashboard — scoped to the caller's own enrolments (capability-based),
// so no role gate: any authenticated user gets their journey + upcoming cohorts.
router.get(
  "/dashboard",
  verifyToken,
  asyncHandler(ctrl.getDashboard)
);

// Upcoming cohorts (from the CMS) for the learner's course + payment country.
router.get(
  "/upcoming-cohorts",
  verifyToken,
  asyncHandler(ctrl.getUpcomingCohorts)
);

// "My Courses" — scoped to the caller's own enrolments, so no role gate
// (capability-based: a sponsor-role user who also attends still sees their courses).
router.get(
  "/trainings",
  verifyToken,
  asyncHandler(ctrl.listMyTrainings)
);

// The caller's own booked exam vouchers — powers the in-portal booking banner.
// Capability-based (own enrolments only), so no role gate.
router.get(
  "/voucher-bookings",
  verifyToken,
  asyncHandler(ctrl.listMyVoucherBookings)
);

// Capability-based (verifyToken only, no role gate): the service 403s unless the
// caller holds a live seat on this training, so a user whose default portal is
// sponsor but who also attends a course can still open their own training.
router.get(
  "/training/:trainingId",
  verifyToken,
  asyncHandler(ctrl.getTrainingDetail)
);

// Certificates — scoped to the caller's own completed enrolments
// (capability-based, no role gate, like /dashboard and /trainings).
router.get(
  "/certificates",
  verifyToken,
  asyncHandler(ctrl.listCertificates)
);

// Submit the post-training feedback survey → issues (unlocks) the certificate.
router.post(
  "/certificates/:trainingRef/survey",
  verifyToken,
  asyncHandler(ctrl.submitCertificateSurvey)
);

// Printable certificate data — 403 until the survey has been submitted.
router.get(
  "/certificates/:trainingRef",
  verifyToken,
  asyncHandler(ctrl.getCertificate)
);

// Surveys for the caller's enrolled trainings + submitting a response
// (capability-based, no role gate — like /dashboard and /trainings).
router.get(
  "/surveys",
  verifyToken,
  asyncHandler(ctrl.listSurveys)
);

router.post(
  "/surveys/:surveyId/responses",
  verifyToken,
  asyncHandler(ctrl.submitSurveyResponse)
);

// Support tickets — raised and viewed by the learner (capability-based, no role gate).
router.post(
  "/tickets",
  verifyToken,
  asyncHandler(ticketCtrl.learnerCreate)
);

router.get(
  "/tickets",
  verifyToken,
  asyncHandler(ticketCtrl.learnerList)
);

router.get(
  "/tickets/:ticketId",
  verifyToken,
  asyncHandler(ticketCtrl.learnerGet)
);

router.post(
  "/tickets/:ticketId/messages",
  verifyToken,
  asyncHandler(ticketCtrl.learnerReply)
);

// The caller's own attendance across their enrolled trainings (capability-based).
router.get(
  "/attendance",
  verifyToken,
  asyncHandler(ctrl.listMyAttendance)
);

export default router;
