// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Daily check-in on Base (UTC calendar day, no ETH)
/// @dev Stores `lastDayIndex + 1` so day 0 is distinguishable from "never checked"
contract CheckIn {
    uint256 internal constant SECONDS_PER_DAY = 86400;

    /// @notice `0` = never checked in; otherwise `lastUtcDayIndex + 1`
    mapping(address => uint256) public lastCheckDayPlusOne;
    mapping(address => uint256) public streakDays;

    event CheckedIn(address indexed user, uint256 dayIndex, uint256 streak);

    error NoEthAllowed();
    error AlreadyCheckedInToday();

    /// @notice UTC day index: `block.timestamp / 86400`
    function currentDayIndex() public view returns (uint256) {
        return block.timestamp / SECONDS_PER_DAY;
    }

    /// @dev Reverts if `msg.value != 0`. One successful check-in per UTC day per address.
    function checkIn() external payable {
        if (msg.value != 0) revert NoEthAllowed();

        uint256 day = currentDayIndex();
        uint256 stored = lastCheckDayPlusOne[msg.sender];

        if (stored != 0 && stored - 1 == day) {
            revert AlreadyCheckedInToday();
        }

        uint256 last = stored == 0 ? type(uint256).max : stored - 1;

        uint256 newStreak;
        if (last == type(uint256).max) {
            newStreak = 1;
        } else if (day == last + 1) {
            newStreak = streakDays[msg.sender] + 1;
        } else {
            newStreak = 1;
        }

        streakDays[msg.sender] = newStreak;
        lastCheckDayPlusOne[msg.sender] = day + 1;

        emit CheckedIn(msg.sender, day, newStreak);
    }
}
