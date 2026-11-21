// AUTO-GENERATED - do not edit.
/** One animation of a model, with the activities it plays for. */
declare interface AnimationData {
	/** The animation's name in the model. */
	readonly name: string
	/**
	 * The activities and activity modifiers the animation is tagged with, each name once:
	 * `Entity.GetAnimationID` picks animations by them.
	 */
	readonly activities: AnimationActivityData[]
	/** How many frames the animation has; it plays `fps` of them a second. */
	readonly frameCount: number
	/** Frames a second the animation plays at; 0 when the model gives no finite rate. */
	readonly fps: number
}
/**
 * A loaded model's animations, attachments and hitboxes: `Entity.ModelData`. The methods that take
 * or give vectors pass them through the shared IOBuffer, which `Vector3.toIOBuffer` writes and
 * `Vector3.fromIOBuffer` reads.
 */
interface ModelData {
	/**
	 * The model's animations, in the order `Entity.GetAnimationID` indexes them. A new array on
	 * every read: `Entity.Animations` keeps one.
	 */
	readonly animations: AnimationData[]
	/**
	 * Names of the model's attachments, in the order the attachment methods index them; empty when
	 * it has none. A new array on every read: `Entity.Attachments` keeps one.
	 */
	readonly attachments: string[]

	/**
	 * Writes the box around the model into the IOBuffer, in its own space and unscaled: the least
	 * corner at 0, the greatest at 3.
	 * @example
	 * model.getBounds()
	 * const min = Vector3.fromIOBuffer(), max = Vector3.fromIOBuffer(3)
	 */
	getBounds(): void
	/** The model's hitbox sets, one for each name. Built anew on every call. */
	getHitboxSets(): HitboxSetData[]

	/**
	 * Turns the model's position and angles in the IOBuffer (a `Vector3` at 0, a `QAngle` at 3)
	 * into those of attachment `attachmentID` `time` seconds into animation `animationID`, written
	 * back to the same places; an `attachmentID` the model does not have leaves them as they were.
	 * `Entity.GetAttachmentPosition` does all of it by attachment name.
	 * @param animationID Index into {@link animations}; -1, or one the model does not have, keeps
	 * the skeleton in its rest pose.
	 * @param attachmentID Index into {@link attachments}.
	 * @param time Seconds into the animation, wrapped around its length.
	 * @param scale The model's scale.
	 */
	getAttachmentData(
		animationID: number,
		attachmentID: number,
		time: number,
		scale: number,
	): void

	/**
	 * Multiplies the 3×4 matrix in the IOBuffer (twelve floats at 0, laid out as
	 * `Matrix3x4.values`) by the transform of attachment `attachmentID` in the model, `time`
	 * seconds into animation `animationID`: pass the model's world transform, read back the
	 * attachment's. An `attachmentID` the model does not have leaves the matrix as it was.
	 * @param animationID Index into {@link animations}; -1, or one the model does not have, keeps
	 * the skeleton in its rest pose.
	 * @param attachmentID Index into {@link attachments}.
	 * @param time Seconds into the animation, wrapped around its length.
	 */
	getAttachmentMatrix?(
		animationID: number,
		attachmentID: number,
		time: number,
	): void
}
/** An activity an animation is tagged with. */
declare interface AnimationActivityData {
	/**
	 * The name as the model spells it: an activity such as `ACT_DOTA_RUN`, or a modifier of one
	 * such as `injured`.
	 */
	readonly name: string
	/** The activity's number as the model gives it. */
	readonly activity: number
	/** The flags the model gives the activity. */
	readonly flags: number
	/**
	 * The activity's weight: of the animations matching as many names, `Entity.GetAnimationID`
	 * picks the one whose matched weights add up highest.
	 */
	readonly weight: number
}
/** A named set of a model's hitboxes. */
declare interface HitboxSetData {
	/**
	 * The set's name in the model. `Entity` sizes its bounding box from the `select_low` set, or
	 * from `select_high` when that is empty or missing.
	 */
	readonly name: string
	/** The hitboxes of the set, in the model's order. */
	readonly hitboxes: HitboxData[]
}
/** A hitbox of a model: a box, a sphere or a capsule riding one bone. */
declare interface HitboxData {
	/** The hitbox's name as the model gives it. */
	readonly name: string
	/** The bone it rides, as the hitbox names it. */
	readonly boneName: string
	/** Index of that bone in the model's skeleton, matched case aside; -1 when there is none. */
	readonly boneIndex: number
	/** The hitbox group the model puts it in. */
	readonly groupId: number
	/** 0 for a box, 1 for a sphere, 2 for a capsule. */
	readonly shapeType: number
	/** Radius of a sphere or a capsule; a box does not use it. */
	readonly radius: number
	/** Whether the hitbox follows only its bone's position, not its rotation. */
	readonly translationOnly: boolean
	/** In the bone's space: a box's least corner, a sphere's centre or one end of a capsule. */
	readonly localMin: [number, number, number]
	/** In the bone's space: a box's greatest corner or the other end of a capsule. */
	readonly localMax: [number, number, number]
	/**
	 * Least corner of the box around the hitbox, in the model's space with the skeleton in its rest
	 * pose.
	 */
	readonly min: [number, number, number]
	/** Greatest corner of the box around the hitbox, as {@link min}. */
	readonly max: [number, number, number]
}
