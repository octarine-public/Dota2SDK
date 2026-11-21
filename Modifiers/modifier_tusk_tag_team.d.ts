// AUTO-GENERATED - do not edit.
/**
 * Tag Team on an enemy: attacks on it deal `bonus_damage` more - of any hero, or of a unit Tusk's
 * player owns (`Unit.PlayerOwnerID`); none while it is spell immune.
 */
declare class modifier_tusk_tag_team extends Modifier implements IDebuff {
	public readonly IsHidden = false
	public readonly DebuffModifierName: string
	public IsDebuff(): this is IDebuff
}
