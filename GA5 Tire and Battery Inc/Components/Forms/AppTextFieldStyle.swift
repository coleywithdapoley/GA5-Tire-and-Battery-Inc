//
//  AppTextFieldStyle.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

/// Standalone text field styling outside `Form` (e.g. future inline fields).
struct AppTextFieldStyle: TextFieldStyle {
    func _body(configuration: TextField<_Label>) -> some View {
        configuration
            .font(.appBody)
            .foregroundStyle(Color.textPrimary)
            .padding(Spacing.md)
            .background(Color.surfaceElevated)
            .clipShape(RoundedRectangle(cornerRadius: AppRadius.md))
            .overlay(
                RoundedRectangle(cornerRadius: AppRadius.md)
                    .stroke(Color.secondary.opacity(0.25), lineWidth: 1)
            )
    }
}

extension TextField {
    func appTextFieldStyle() -> some View {
        textFieldStyle(AppTextFieldStyle())
    }
}

#Preview {
    VStack(spacing: Spacing.md) {
        TextField("Vehicle", text: .constant("2020 Honda Accord"))
            .appTextFieldStyle()
    }
    .padding()
    .appScreenBackground()
}
