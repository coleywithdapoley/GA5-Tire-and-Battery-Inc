//
//  AppColors.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

extension Color {
    // MARK: - Brand palette

    private static let brandPrimaryBase = Color(red: 0.11, green: 0.16, blue: 0.22)
    private static let brandAccentBase = Color(red: 0.91, green: 0.36, blue: 0.05)
    private static let brandSecondaryBase = Color(red: 0.20, green: 0.28, blue: 0.36)

    // MARK: - Semantic tokens (preferred in new code)

    /// Primary brand / headline color (navy).
    static let primary = brandPrimaryBase
    /// CTA and emphasis (safety orange).
    static let accent = brandAccentBase
    /// Secondary UI chrome (borders, map placeholders).
    static let secondary = brandSecondaryBase
    /// Screen background behind scroll content.
    static let surface = Color(uiColor: .systemGroupedBackground)
    /// Cards, rows, and grouped panels.
    static let surfaceElevated = Color(uiColor: .secondarySystemGroupedBackground)
    /// Primary readable text.
    static let textPrimary = Color.primary
    /// Supporting text and captions.
    static let textSecondary = Color.secondary
    /// Subtle highlight panels (trust banners, help blocks).
    static let surfaceAccent = primary.opacity(0.06)
    /// Status colors.
    static let success = Color.green
    static let error = Color.red

    // MARK: - Legacy aliases (existing screens)

    static let brandPrimary = primary
    static let brandAccent = accent
    static let brandSecondary = secondary
    static let surfaceBackground = surface
    static let cardBackground = surfaceElevated
}
