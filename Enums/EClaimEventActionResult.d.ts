// AUTO-GENERATED - do not edit.
/**
 * How the Game Coordinator answered a claim of an event's action
 * (`GCMessages.ClaimEventAction`): the `result` of `EventActionClaimed`.
 */
declare const enum EClaimEventActionResult {
	Success = 0,
	InvalidEvent = 1,
	EventNotActive = 2,
	InvalidAction = 3,
	ServerError = 4,
	InsufficientPoints = 5,
	InsufficientLevel = 6,
	AlreadyClaimed = 7,
	SDOLockFailure = 8,
	SDOLoadFailure = 9,
	EventNotOwned = 10,
	Timeout = 11,
	RequiresPlusSubscription = 12,
	InvalidItem = 13
}
