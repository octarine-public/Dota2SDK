// AUTO-GENERATED - do not edit.
/**
 * What a projectile stops at on its way, a bit each (`Ability.CollisionFlags`): `Units` any unit,
 * `Heroes` and `Creeps` that kind only, `Runes` and `Trees` a rune or tree on its line. Whose
 * units it stops at is `CollisionTeam`.
 */
declare const enum CollisionFlag {
	None = 0,
	Creeps = 1,
	Heroes = 2,
	Units = 4,
	Runes = 8,
	Trees = 16
}
