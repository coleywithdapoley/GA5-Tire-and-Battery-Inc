//
//  AppTypography.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

extension Font {
    static let appLargeTitle = Font.system(.largeTitle, design: .rounded, weight: .bold)
    static let appTitle = Font.system(.title2, design: .rounded, weight: .semibold)
    static let appHeadline = Font.system(.headline, weight: .semibold)
    static let appSubheadline = Font.system(.subheadline, weight: .medium)
    static let appBody = Font.system(.body)
    static let appCaption = Font.system(.caption, weight: .medium)
    static let appButton = Font.system(.body, weight: .semibold)
    static let appFieldLabel = Font.system(.subheadline, weight: .medium)
}

enum AppTextStyle {
    case largeTitle
    case title
    case headline
    case subheadline
    case body
    case caption
    case button
    case fieldLabel

    var font: Font {
        switch self {
        case .largeTitle: .appLargeTitle
        case .title: .appTitle
        case .headline: .appHeadline
        case .subheadline: .appSubheadline
        case .body: .appBody
        case .caption: .appCaption
        case .button: .appButton
        case .fieldLabel: .appFieldLabel
        }
    }

    var color: Color {
        switch self {
        case .largeTitle, .title, .headline, .subheadline:
            .primary
        case .body, .button:
            .textPrimary
        case .caption, .fieldLabel:
            .textSecondary
        }
    }
}

extension Text {
    func appStyle(_ style: AppTextStyle) -> Text {
        font(style.font).foregroundStyle(style.color)
    }
}
