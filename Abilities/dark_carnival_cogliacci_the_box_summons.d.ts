// AUTO-GENERATED - do not edit.
/**
 * Cogliacci's box summons: he stands in one place and sets out `max_box_count` boxes in pairs, one
 * pair each `box_interval`, for `chase_delay` after the last. He strikes nobody meanwhile.
 */
declare class dark_carnival_cogliacci_the_box_summons extends Ability {
	public get LeavesCasterOpen(): boolean
	/** The game counts it from the boxes: its data gives no `AbilityChannelTime`. */
	public GetBaseChannelTimeForLevel(level: number): number
}
