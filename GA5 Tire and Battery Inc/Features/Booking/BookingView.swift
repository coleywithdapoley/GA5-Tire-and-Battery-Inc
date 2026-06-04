//
//  BookingView.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

private enum BookingField: Hashable {
    case fullName
    case phone
    case email
    case vehicle
    case notes
}

struct BookingView: View {
    @StateObject private var viewModel: BookingViewModel
    @FocusState private var focusedField: BookingField?

    @MainActor
    init(viewModel: BookingViewModel? = nil) {
        _viewModel = StateObject(wrappedValue: viewModel ?? BookingViewModel())
    }

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    BookingIntroSection(
                        intro: viewModel.introTitle,
                        detail: viewModel.introDetail
                    )
                }

                Section("Your Information") {
                    TextField("Full name", text: $viewModel.fullName)
                        .textContentType(.name)
                        .focused($focusedField, equals: .fullName)

                    TextField("Phone number", text: $viewModel.phone)
                        .keyboardType(.phonePad)
                        .textContentType(.telephoneNumber)
                        .focused($focusedField, equals: .phone)

                    TextField("Email", text: $viewModel.email)
                        .keyboardType(.emailAddress)
                        .textContentType(.emailAddress)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .focused($focusedField, equals: .email)
                }

                Section("Vehicle & Service") {
                    TextField("Vehicle", text: $viewModel.vehicle, prompt: Text("e.g. 2020 Honda Accord"))
                        .textContentType(.none)
                        .focused($focusedField, equals: .vehicle)

                    Picker("Service type", selection: $viewModel.serviceType) {
                        ForEach(ServiceTypeOption.allCases) { option in
                            Text(option.rawValue).tag(option)
                        }
                    }

                    DatePicker(
                        "Preferred date",
                        selection: $viewModel.preferredDate,
                        in: Date()...,
                        displayedComponents: .date
                    )
                }

                Section("Details") {
                    TextField(
                        "Notes or issue description",
                        text: $viewModel.notes,
                        prompt: Text("Tire size, symptoms, or preferred time window"),
                        axis: .vertical
                    )
                    .lineLimit(3...6)
                    .focused($focusedField, equals: .notes)
                }

                Section {
                    PrimaryButton(AppCopy.sendRequest, systemImageName: "paperplane.fill") {
                        focusedField = nil
                        viewModel.submitRequest()
                    }
                    .listRowInsets(EdgeInsets(top: Spacing.sm, leading: 0, bottom: Spacing.sm, trailing: 0))
                    .listRowBackground(Color.clear)
                }

                Section {
                    BookingDemoNotice()
                        .listRowInsets(EdgeInsets())
                        .listRowBackground(Color.clear)
                }
            }
            .scrollContentBackground(.hidden)
            .appScreenBackground()
            .navigationTitle("Request Service")
            .navigationBarTitleDisplayMode(.large)
            .toolbar {
                ToolbarItemGroup(placement: .keyboard) {
                    Spacer()
                    Button("Done") { focusedField = nil }
                }
            }
            .alert(AppCopy.alertCheckForm, isPresented: validationBinding) {
                Button(AppCopy.alertOK, role: .cancel) { viewModel.validationMessage = nil }
            } message: {
                Text(viewModel.validationMessage ?? "")
            }
            .alert(AppCopy.alertRequestReceived, isPresented: $viewModel.showConfirmation) {
                Button(AppCopy.alertOK, role: .cancel) {}
            } message: {
                Text(viewModel.confirmationMessage)
            }
        }
    }

    private var validationBinding: Binding<Bool> {
        Binding(
            get: { viewModel.validationMessage != nil },
            set: { if !$0 { viewModel.validationMessage = nil } }
        )
    }
}

#Preview("Empty form") {
    BookingView()
        .previewAppShell()
}

#Preview("Sample data") {
    BookingView(viewModel: .preview)
        .previewAppShell()
}
